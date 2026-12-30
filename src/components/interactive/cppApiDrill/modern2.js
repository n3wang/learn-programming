/** Check 5 — Smart Pointers & Forwarding (lessons 12–14, Effective Modern C++ Items 18–30). */
import {card, uses, avoids} from './cardHelpers';

const cpp = String.raw;

export const CHALLENGES = [
  card({
    id: 'cpp5-factory', lesson: 'cpp-5', api: 'unique', title: 'A factory that returns ownership',
    prompt: 'Write `makeShape`: a `Circle` for the kind `c`, otherwise a `Square`. Return a [[green:unique_ptr<Shape>]] built with `make_unique`.',
    given: cpp`
#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Shape {
    virtual ~Shape() = default;
    virtual string name() const = 0;
};
struct Circle : Shape { string name() const override { return "Circle"; } };
struct Square : Shape { string name() const override { return "Square"; } };`,
    todo: "unique_ptr<Shape> makeShape(char kind): 'c' gives a Circle, anything else a Square",
    solution: cpp`
unique_ptr<Shape> makeShape(char kind) {
    if (kind == 'c') return make_unique<Circle>();
    return make_unique<Square>();
}`,
    main: cpp`
int main() {
    auto a = makeShape('c');
    auto b = makeShape('s');
    cout << a->name() << " " << b->name() << endl;
    return 0;
}`,
    out: 'Circle Square',
    checks: [uses('make_unique', 'make_unique')],
  }),
  card({
    id: 'cpp5-deleters', lesson: 'cpp-5', api: 'shared', title: 'Different deleters, one type',
    prompt: 'Write `makeAll`: a vector of `shared_ptr<Res>` holding resource 1 (deleted with `logDelete`) and resource 2 (deleted with `quietDelete`). A [[purple:shared_ptr]] keeps its deleter **out of its type**, so both fit in one vector.',
    given: cpp`
#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Res { int id; };
void logDelete(Res* r) { cout << "log delete " << r->id << endl; delete r; }
void quietDelete(Res* r) { delete r; }`,
    todo: 'vector<shared_ptr<Res>> makeAll(): Res{1} with logDelete, Res{2} with quietDelete',
    solution: cpp`
vector<shared_ptr<Res>> makeAll() {
    vector<shared_ptr<Res>> all;
    all.push_back(shared_ptr<Res>(new Res{1}, logDelete));
    all.push_back(shared_ptr<Res>(new Res{2}, quietDelete));
    return all;
}`,
    main: cpp`
int main() {
    {
        auto all = makeAll();
        cout << all.size() << endl;
    }
    cout << "done" << endl;
    return 0;
}`,
    out: '2\nlog delete 1\ndone',
    checks: [uses('shared_ptr\\s*<\\s*Res\\s*>\\s*\\(\\s*new[^;]*,\\s*(log|quiet)Delete', 'shared_ptr<Res>(new Res…, deleter)')],
  }),
  card({
    id: 'cpp5-weak', lesson: 'cpp-5', api: 'shared', title: 'Observers that may be gone',
    prompt: 'Write `Subject`: `attach` stores an observer **without keeping it alive**; `notifyAll() const` calls `notify()` on every observer that still exists and returns how many that were. Use [[purple:weak_ptr]] and `lock()`.',
    given: cpp`
#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>
using namespace std;

struct Observer {
    string name;
    explicit Observer(string n) : name(std::move(n)) {}
    void notify() const { cout << name << " notified" << endl; }
};`,
    todo: 'class Subject: void attach(const shared_ptr<Observer>&), int notifyAll() const',
    solution: cpp`
class Subject {
    vector<weak_ptr<Observer>> observers_;
public:
    void attach(const shared_ptr<Observer>& o) { observers_.push_back(o); }
    int notifyAll() const {
        int n = 0;
        for (const auto& w : observers_) {
            if (auto sp = w.lock()) {
                sp->notify();
                ++n;
            }
        }
        return n;
    }
};`,
    main: cpp`
int main() {
    Subject s;
    auto a = make_shared<Observer>("A");
    auto b = make_shared<Observer>("B");
    s.attach(a);
    s.attach(b);
    b.reset();
    int n = s.notifyAll();
    cout << n << " live" << endl;
    return 0;
}`,
    out: 'A notified\n1 live',
    checks: [uses('weak_ptr', 'weak_ptr'), uses('\\.lock\\s*\\(\\s*\\)', 'lock()')],
  }),
  card({
    id: 'cpp5-cycle', lesson: 'cpp-5', api: 'shared', title: 'A list without a leak',
    prompt: 'Write `Node` for a doubly linked list: `next` owns the following node, `prev` points back [[red:without owning]]. Both destructors must run when the scope ends: `~Node 1`, then `~Node 2`.',
    given: cpp`
#include <iostream>
#include <memory>
using namespace std;`,
    todo: 'struct Node: int id, shared_ptr next, back-pointer prev, explicit Node(int), a destructor that prints "~Node <id>"',
    solution: cpp`
struct Node {
    int id;
    shared_ptr<Node> next;
    weak_ptr<Node> prev;
    explicit Node(int i) : id(i) {}
    ~Node() { cout << "~Node " << id << endl; }
};`,
    main: cpp`
int main() {
    {
        auto a = make_shared<Node>(1);
        auto b = make_shared<Node>(2);
        a->next = b;
        b->prev = a;
        cout << "built" << endl;
    }
    cout << "done" << endl;
    return 0;
}`,
    out: 'built\n~Node 1\n~Node 2\ndone',
    checks: [uses('weak_ptr\\s*<\\s*Node\\s*>', 'weak_ptr<Node> prev')],
  }),
  card({
    id: 'cpp5-forward', lesson: 'cpp-5', api: 'forwarding', title: 'A perfect-forwarding make',
    prompt: 'Write `make<T>(args...)`: it builds a `T` on the heap from **any** arguments and returns a `unique_ptr<T>`. Forward each argument so lvalues stay [[orange:lvalues]] and rvalues stay [[green:rvalues]].',
    given: cpp`
#include <iostream>
#include <memory>
#include <string>
#include <utility>
using namespace std;

struct Text {};
struct Holder {
    explicit Holder(const Text&) { cout << "copy" << endl; }
    explicit Holder(Text&&) { cout << "move" << endl; }
    Holder(const string& s, int n) { cout << s << " " << n << endl; }
};`,
    todo: 'the make function template, taking any arguments for T',
    solution: cpp`
template <typename T, typename... Args>
unique_ptr<T> make(Args&&... args) {
    return unique_ptr<T>(new T(std::forward<Args>(args)...));
}`,
    main: cpp`
int main() {
    Text t;
    make<Holder>(t);
    make<Holder>(Text());
    make<Holder>(string("pair"), 7);
    return 0;
}`,
    out: 'copy\nmove\npair 7',
    checks: [uses('std::forward\\s*<\\s*Args\\s*>', 'std::forward<Args>(args)...'), uses('Args\\s*&&\\s*\\.\\.\\.', 'Args&&...')],
  }),
  card({
    id: 'cpp5-enable-if', lesson: 'cpp-5', api: 'forwarding', title: 'Constrain a template',
    prompt: 'Write two `describe` templates that return `"integral"` for integer types and `"floating"` for floating-point types. Switch each one on with [[purple:std::enable_if_t]] in its return type.',
    given: cpp`
#include <iostream>
#include <string>
#include <type_traits>
using namespace std;`,
    todo: 'two describe templates: one for integral types, one for floating-point types',
    solution: cpp`
template <typename T>
enable_if_t<is_integral<T>::value, string> describe(T) {
    return "integral";
}

template <typename T>
enable_if_t<is_floating_point<T>::value, string> describe(T) {
    return "floating";
}`,
    main: cpp`
int main() {
    cout << describe(5) << " " << describe(2.5) << " " << describe(short(3)) << endl;
    return 0;
}`,
    out: 'integral floating integral',
    checks: [uses('enable_if', 'enable_if')],
  }),
  card({
    id: 'cpp5-shared-from-this', lesson: 'cpp-5', api: 'shared', title: 'A shared_ptr to myself',
    prompt: 'Write `Session` with `self()`, returning a `shared_ptr<Session>` to the object [[red:that shares the same control block]]. Never write `shared_ptr<Session>(this)`: that would create a second owner.',
    given: cpp`
#include <iostream>
#include <memory>
using namespace std;`,
    todo: 'class Session with a self() member that returns a shared_ptr<Session> to the same object',
    solution: cpp`
class Session : public enable_shared_from_this<Session> {
public:
    shared_ptr<Session> self() { return shared_from_this(); }
};`,
    main: cpp`
int main() {
    auto s = make_shared<Session>();
    auto t = s->self();
    cout << s.use_count() << " " << (s == t) << endl;
    return 0;
}`,
    out: '2 1',
    checks: [uses('enable_shared_from_this', 'enable_shared_from_this'), uses('shared_from_this\\s*\\(\\s*\\)', 'shared_from_this()'), avoids('\\(\\s*this\\s*\\)', 'shared_ptr<Session>(this)')],
  }),
];
