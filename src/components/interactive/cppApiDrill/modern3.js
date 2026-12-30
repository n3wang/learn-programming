/** Check 6 — Lambdas, Concurrency & Tweaks (lessons 15–17, Effective Modern C++ Items 31–42). */
import {card, uses, avoids} from './cardHelpers';

const cpp = String.raw;

export const CHALLENGES = [
  card({
    id: 'cpp6-counter', lesson: 'cpp-6', api: 'lambda', title: 'A closure with its own state',
    prompt: 'Write `makeCounter`: it returns a closure that gives `1`, then `2`, then `3`… on each call. Each closure keeps [[purple:its own counter]]: create it with an init capture and make the body `mutable`.',
    given: cpp`
#include <iostream>
using namespace std;`,
    todo: 'auto makeCounter(), returning a closure that keeps its own state',
    solution: cpp`
auto makeCounter() {
    return [n = 0]() mutable { return ++n; };
}`,
    main: cpp`
int main() {
    auto c = makeCounter();
    c();
    c();
    auto d = makeCounter();
    cout << c() << " " << d() << endl;
    return 0;
}`,
    out: '3 1',
    checks: [uses('\\bmutable\\b', 'mutable'), uses('\\[\\s*\\w+\\s*=\\s*0\\s*\\]', 'an init capture [n = 0]')],
  }),
  card({
    id: 'cpp6-promise', lesson: 'cpp-6', api: 'promise', title: 'Wait for a one-shot event',
    prompt: 'Write `worker`: it must [[red:wait until the signal arrives]] (`go` is the future side of a `promise<void>`), and only then append `B` to `out`.',
    given: cpp`
#include <functional>
#include <future>
#include <iostream>
#include <string>
#include <thread>
using namespace std;`,
    todo: 'void worker(future<void>& go, string& out)',
    solution: cpp`
void worker(future<void>& go, string& out) {
    go.wait();
    out += "B";
}`,
    main: cpp`
int main() {
    promise<void> p;
    future<void> f = p.get_future();
    string out = "A";
    thread t(worker, ref(f), ref(out));
    p.set_value();
    t.join();
    cout << out << endl;
    return 0;
}`,
    out: 'AB',
    checks: [uses('\\.wait\\s*\\(\\s*\\)|\\.get\\s*\\(\\s*\\)', 'go.wait()')],
  }),
  card({
    id: 'cpp6-this', lesson: 'cpp-6', api: 'lambda', title: 'Say this on purpose',
    prompt: 'Write `Scaler::apply`: return a new vector with every element multiplied by `factor_`. Use `transform` with a lambda that captures [[orange:this]] **explicitly** (no `[=]` or `[&]`). The lambda runs right away, so it cannot dangle.',
    given: cpp`
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;`,
    todo: 'class Scaler: explicit Scaler(int), vector<int> apply(const vector<int>&) const',
    solution: cpp`
class Scaler {
    int factor_;
public:
    explicit Scaler(int f) : factor_(f) {}
    vector<int> apply(const vector<int>& in) const {
        vector<int> out(in.size());
        transform(in.begin(), in.end(), out.begin(), [this](int x) { return x * factor_; });
        return out;
    }
};`,
    main: cpp`
int main() {
    Scaler s(2);
    vector<int> r = s.apply({1, 2, 3});
    cout << r[0] << " " << r[1] << " " << r[2] << endl;
    return 0;
}`,
    out: '2 4 6',
    checks: [uses('\\[\\s*this\\s*\\]', '[this]'), avoids('\\[\\s*[=&]\\s*\\]', 'a default capture')],
  }),
  card({
    id: 'cpp6-async', lesson: 'cpp-6', api: 'future', title: 'A task with a result',
    prompt: 'Write `fibAsync(n)`: run `fib(n)` as a [[green:task]] that is **guaranteed** to use its own thread, and return its result through the future.',
    given: cpp`
#include <future>
#include <iostream>
using namespace std;

int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }`,
    todo: 'int fibAsync(int n) using std::async',
    solution: cpp`
int fibAsync(int n) {
    auto f = async(launch::async, fib, n);
    return f.get();
}`,
    main: cpp`
int main() {
    cout << fibAsync(20) << endl;
    return 0;
}`,
    out: '6765',
    checks: [uses('launch::async', 'std::launch::async')],
  }),
  card({
    id: 'cpp6-joinable', lesson: 'cpp-6', api: 'thread', title: 'Join only once',
    prompt: 'Write `finish(t)`: wait for the thread, but [[red:only if it is still joinable]] so that calling it twice is harmless (joining twice is an error).',
    given: cpp`
#include <iostream>
#include <thread>
using namespace std;`,
    todo: 'void finish(thread& t): wait for the thread, safe even when called twice',
    solution: cpp`
void finish(thread& t) {
    if (t.joinable()) {
        t.join();
    }
}`,
    main: cpp`
int main() {
    thread t([] {});
    cout << "before " << t.joinable() << endl;
    finish(t);
    cout << "after " << t.joinable() << endl;
    finish(t);
    cout << "second finish ok" << endl;
    return 0;
}`,
    out: 'before 1\nafter 0\nsecond finish ok',
    checks: [uses('if\\s*\\(\\s*\\w+\\.joinable', 'if (t.joinable())'), uses('\\.join\\s*\\(\\s*\\)', 'join()')],
  }),
  card({
    id: 'cpp6-atomic', lesson: 'cpp-6', api: 'atomic', title: 'Tell main you are done',
    prompt: 'Write `worker`: store `42` in `result` and then raise the [[blue:atomic]] flag `done`. Main spins on `done`, so it must see the result when the flag is up.',
    given: cpp`
#include <atomic>
#include <iostream>
#include <thread>
using namespace std;

atomic<bool> done(false);
int result = 0;`,
    todo: 'void worker(): store the result, then raise the flag',
    solution: cpp`
void worker() {
    result = 42;
    done = true;
}`,
    main: cpp`
int main() {
    thread t(worker);
    while (!done.load()) {
        this_thread::yield();
    }
    cout << "result " << result << endl;
    t.join();
    return 0;
}`,
    out: 'result 42',
    checks: [uses('done\\s*(=\\s*true|\\.store\\s*\\(\\s*true)', 'done = true')],
  }),
  card({
    id: 'cpp6-emplace', lesson: 'cpp-6', api: 'emplace', title: 'Add only once',
    prompt: 'Write `addOnce`: add the pair to the map with [[purple:emplace]] and return `true` only if it was **really inserted**. Adding an existing key must not overwrite it.',
    given: cpp`
#include <iostream>
#include <map>
#include <string>
using namespace std;`,
    todo: 'bool addOnce(map<string, int>& m, const string& key, int value)',
    solution: cpp`
bool addOnce(map<string, int>& m, const string& key, int value) {
    return m.emplace(key, value).second;
}`,
    main: cpp`
int main() {
    map<string, int> m;
    bool a = addOnce(m, "x", 5);
    bool b = addOnce(m, "x", 9);
    cout << a << " " << b << " " << m["x"] << " " << m.size() << endl;
    return 0;
}`,
    out: '1 0 5 1',
    checks: [uses('emplace', 'emplace')],
  }),
  card({
    id: 'cpp6-byvalue', lesson: 'cpp-6', api: 'emplace', title: 'Take it by value, then move',
    prompt: 'Write `Widget::addTag` as **one** function: take the `Text` [[green:by value]] and `std::move` it into the vector. An lvalue costs a copy and a move, an rvalue costs two moves.',
    given: cpp`
#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

struct Text {
    static int copies, moves;
    string s;
    Text(const char* c = "") : s(c) {}
    Text(const Text& o) : s(o.s) { ++copies; }
    Text(Text&& o) noexcept : s(std::move(o.s)) { ++moves; }
};
int Text::copies = 0;
int Text::moves = 0;`,
    todo: 'class Widget: its constructor reserves room for 4 tags, and one addTag member adds a Text',
    solution: cpp`
class Widget {
    vector<Text> tags_;
public:
    Widget() { tags_.reserve(4); }
    void addTag(Text t) { tags_.push_back(std::move(t)); }
};`,
    main: cpp`
int main() {
    Widget w;
    Text a("a"), b("b");
    Text::copies = Text::moves = 0;
    w.addTag(a);
    cout << "lvalue: copies " << Text::copies << " moves " << Text::moves << endl;
    Text::copies = Text::moves = 0;
    w.addTag(std::move(b));
    cout << "rvalue: copies " << Text::copies << " moves " << Text::moves << endl;
    return 0;
}`,
    out: 'lvalue: copies 1 moves 1\nrvalue: copies 0 moves 2',
    checks: [uses('addTag\\s*\\(\\s*Text\\s+\\w+\\s*\\)', 'addTag(Text t)'), uses('push_back\\s*\\(\\s*std::move', 'push_back(std::move(t))')],
  }),
];
