/** Check 3 — Techniques II and Design (lessons 7–8). */
import {card, uses} from './cardHelpers';

const cpp = String.raw;

const INCLUDES = cpp`
#include <iostream>
#include <map>
#include <memory>
#include <string>
using namespace std;`.trim();

export const CHALLENGES = [
  card({
    id: 'cpp3-override', lesson: 'cpp-3', api: 'abstract', title: 'A safe override',
    prompt: 'Write `Dog`, derived from `Animal`, whose `speak()` returns `Woof`. Mark it so that a [[red:wrong name or a missing const]] becomes a **compile error**.',
    given: cpp`
${INCLUDES}

struct Animal {
    virtual ~Animal() = default;
    virtual string speak() const { return "..."; }
};`,
    todo: 'struct Dog, derived from Animal',
    solution: cpp`
struct Dog : Animal {
    string speak() const override { return "Woof"; }
};`,
    main: cpp`
int main() {
    unique_ptr<Animal> a = make_unique<Dog>();
    cout << a->speak() << endl;
    return 0;
}`,
    out: 'Woof',
    checks: [uses('\\boverride\\b', 'override')],
  }),
  card({
    id: 'cpp3-extern', lesson: 'cpp-3', api: 'linkage', title: 'A callback for C',
    prompt: 'The C function `qsort` needs a comparison function. Write `byValue(const void* a, const void* b)` with **C linkage**: return a negative, zero or positive `int` to sort [[green:smallest first]].',
    given: cpp`
#include <cstdlib>
#include <iostream>
using namespace std;`,
    todo: 'int byValue(const void* a, const void* b), with C linkage',
    solution: cpp`
extern "C" int byValue(const void* a, const void* b) {
    int x = *static_cast<const int*>(a);
    int y = *static_cast<const int*>(b);
    return (x > y) - (x < y);
}`,
    main: cpp`
int main() {
    int nums[] = {30, -5, 12, 7};
    qsort(nums, 4, sizeof(int), byValue);
    for (int n : nums) cout << n << " ";
    cout << endl;
    return 0;
}`,
    out: '-5 7 12 30',
    checks: [uses('extern\\s+"C"', 'extern "C"')],
  }),
  card({
    id: 'cpp3-cache', lesson: 'cpp-3', api: 'shared', title: 'A cache that lets go',
    prompt: 'Write `shared_ptr<Image> load(const string& file)`. Keep a static `map<string, weak_ptr<Image>>`: return the cached image if it is [[green:still alive]], otherwise create one and **remember it without owning it**.',
    given: cpp`
${INCLUDES}

struct Image {
    explicit Image(const string& f) { cout << "read " << f << endl; }
};`,
    todo: 'shared_ptr<Image> load(const string& file)',
    solution: cpp`
shared_ptr<Image> load(const string& file) {
    static map<string, weak_ptr<Image>> cache;
    if (auto alive = cache[file].lock()) return alive;
    auto fresh = make_shared<Image>(file);
    cache[file] = fresh;
    return fresh;
}`,
    main: cpp`
int main() {
    auto a = load("cat.png");
    auto b = load("cat.png");
    cout << "same " << (a == b) << endl;
    a.reset();
    b.reset();
    auto c = load("cat.png");
    return 0;
}`,
    out: 'read cat.png\nsame 1\nread cat.png',
    checks: [uses('weak_ptr<\\s*Image\\s*>', 'weak_ptr<Image>')],
  }),
  card({
    id: 'cpp3-observers', lesson: 'cpp-3', api: 'shared', title: 'Observers with weak_ptr',
    prompt: 'Write `notify(msg)`: `lock()` each observer. If it is [[green:alive]], call `onEvent(msg)` and count it; if it is [[red:gone]], erase it from the list. Return the count.',
    given: cpp`
#include <iostream>
#include <string>
#include <vector>
#include <memory>
using namespace std;

struct Observer {
    string name;
    explicit Observer(string n) : name(std::move(n)) {}
    void onEvent(const string& msg) { cout << name << " got " << msg << endl; }
};`,
    starter: cpp`
class Subject {
    vector<weak_ptr<Observer>> observers;
public:
    void attach(const shared_ptr<Observer>& o) { observers.push_back(o); }
    int notify(const string& msg) {
        // TODO
        return 0;
    }
    size_t listed() const { return observers.size(); }
};`,
    solution: cpp`
class Subject {
    vector<weak_ptr<Observer>> observers;
public:
    void attach(const shared_ptr<Observer>& o) { observers.push_back(o); }
    int notify(const string& msg) {
        int count = 0;
        for (auto it = observers.begin(); it != observers.end();) {
            if (shared_ptr<Observer> o = it->lock()) {
                o->onEvent(msg);
                count++;
                ++it;
            } else {
                it = observers.erase(it);
            }
        }
        return count;
    }
    size_t listed() const { return observers.size(); }
};`,
    main: cpp`
int main() {
    Subject s;
    auto a = make_shared<Observer>("A");
    auto b = make_shared<Observer>("B");
    s.attach(a);
    s.attach(b);
    int first = s.notify("start");
    cout << "notified " << first << endl;
    b.reset();
    int n = s.notify("stop");
    cout << "notified " << n << ", still listed " << s.listed() << endl;
    return 0;
}`,
    out: 'A got start\nB got start\nnotified 2\nA got stop\nnotified 1, still listed 1',
    checks: [uses('lock\\s*\\(\\s*\\)', 'it->lock()')],
  }),
  card({
    id: 'cpp3-sparse', lesson: 'cpp-3', api: 'proxy', title: 'Sparse vector with a proxy',
    prompt: 'A plain `operator[]` inserts a zero on every read. Return an `Entry` **proxy** instead: converting it to `double` only looks the value up (0 when missing), and assigning stores the value, or erases it when it is 0.',
    given: cpp`
#include <iostream>
#include <map>
using namespace std;`,
    starter: cpp`
class SparseVec {
public:
    map<int, double> data;
    double& operator[](int i) { return data[i]; }   // TODO: return a proxy
    size_t stored() const { return data.size(); }
};`,
    solution: cpp`
class SparseVec {
public:
    map<int, double> data;

    class Entry {
        SparseVec& vec;
        int index;
    public:
        Entry(SparseVec& v, int i) : vec(v), index(i) {}
        operator double() const {
            auto it = vec.data.find(index);
            return it == vec.data.end() ? 0.0 : it->second;
        }
        Entry& operator=(double v) {
            if (v == 0) vec.data.erase(index);
            else vec.data[index] = v;
            return *this;
        }
    };

    Entry operator[](int i) { return Entry(*this, i); }
    size_t stored() const { return data.size(); }
};`,
    main: cpp`
int main() {
    SparseVec v;
    v[3] = 2.5;
    double a = v[3], b = v[7];
    cout << "v[3]=" << a << " v[7]=" << b << " stored " << v.stored() << endl;
    v[3] = 0;
    cout << "after v[3]=0: stored " << v.stored() << endl;
    double sum = 0;
    for (int i = 0; i < 100; i++) sum += v[i];
    cout << "sum of reads " << sum << (v.stored() == 0 ? "" : " (reads inserted entries!)") << endl;
    return 0;
}`,
    out: 'v[3]=2.5 v[7]=0 stored 1\nafter v[3]=0: stored 0\nsum of reads 0',
    checks: [uses('operator\\s+double\\s*\\(\\s*\\)\\s*const', 'operator double() const')],
  }),
  card({
    id: 'cpp3-dispatch', lesson: 'cpp-3', api: 'typeinfo', title: 'Double dispatch with a table',
    prompt: 'Pick a function by **both** dynamic types. `registerPair` stores `fn` for `(a, b)` and a swapped version for `(b, a)`. `intersect` looks the pair up with `typeid` and returns `no rule` when it is missing.',
    given: cpp`
#include <functional>
#include <iostream>
#include <map>
#include <string>
#include <typeindex>
#include <typeinfo>
#include <utility>
using namespace std;

struct Shape {
    virtual ~Shape() = default;
    virtual string name() const = 0;
};
struct Circle : Shape { string name() const override { return "circle"; } };
struct Box : Shape { string name() const override { return "box"; } };
struct Line : Shape { string name() const override { return "line"; } };`,
    starter: cpp`
using Fn = function<string(const Shape&, const Shape&)>;
map<pair<type_index, type_index>, Fn> table;

void registerPair(type_index a, type_index b, Fn fn) {
    // TODO
}

string intersect(const Shape& x, const Shape& y) {
    // TODO
    return "no rule";
}`,
    solution: cpp`
using Fn = function<string(const Shape&, const Shape&)>;
map<pair<type_index, type_index>, Fn> table;

void registerPair(type_index a, type_index b, Fn fn) {
    table[make_pair(a, b)] = fn;
    table[make_pair(b, a)] = [fn](const Shape& x, const Shape& y) { return fn(y, x); };
}

string intersect(const Shape& x, const Shape& y) {
    auto it = table.find(make_pair(type_index(typeid(x)), type_index(typeid(y))));
    if (it == table.end()) return "no rule";
    return it->second(x, y);
}`,
    main: cpp`
int main() {
    registerPair(typeid(Circle), typeid(Circle), [](const Shape&, const Shape&) { return string("distance check"); });
    registerPair(typeid(Circle), typeid(Box), [](const Shape&, const Shape&) { return string("clamp test"); });
    registerPair(typeid(Box), typeid(Box), [](const Shape&, const Shape&) { return string("overlap test"); });
    Circle c;
    Box b;
    Line l;
    const Shape* shapes[][2] = {{&c, &c}, {&c, &b}, {&b, &c}, {&b, &b}, {&b, &l}};
    for (auto& p : shapes)
        cout << p[0]->name() << "/" << p[1]->name() << ": " << intersect(*p[0], *p[1]) << endl;
    return 0;
}`,
    out: 'circle/circle: distance check\ncircle/box: clamp test\nbox/circle: clamp test\nbox/box: overlap test\nbox/line: no rule',
    checks: [uses('typeid\\s*\\(\\s*x\\s*\\)', 'type_index(typeid(x))')],
  }),
  card({
    id: 'cpp3-account', lesson: 'cpp-3', api: 'abstract', title: 'Abstract base with shared code',
    prompt: 'Make `Account` **abstract**: protected data, constructor and copy assignment, a virtual destructor, and a pure virtual `monthEnd()`. `Savings` adds 1% interest and `Checking` takes a 500-cent fee; mark both `final` with `override`.',
    given: cpp`
#include <iostream>
#include <memory>
#include <type_traits>
#include <vector>
using namespace std;`,
    starter: cpp`
class Account {
public:
    long long balance = 0;
    void deposit(long long c) { balance += c; }
    long long getBalance() const { return balance; }
    virtual void monthEnd() {}
};

class Savings : public Account {
public:
    void monthEnd() { }        // TODO
};

class Checking : public Account {
public:
    void monthEnd() { }        // TODO
};`,
    solution: cpp`
class Account {
protected:
    long long balance = 0;
    Account() = default;
    Account(const Account&) = default;
    Account& operator=(const Account&) = default;
public:
    virtual ~Account() = default;
    void deposit(long long c) { balance += c; }
    long long getBalance() const { return balance; }
    virtual void monthEnd() = 0;
};

class Savings final : public Account {
public:
    void monthEnd() override { balance += balance / 100; }
};

class Checking final : public Account {
public:
    void monthEnd() override { balance -= 500; }
};`,
    main: cpp`
int main() {
    vector<unique_ptr<Account>> accounts;
    accounts.push_back(unique_ptr<Account>(new Savings));
    accounts.push_back(unique_ptr<Account>(new Checking));
    accounts[0]->deposit(100000);
    accounts[1]->deposit(50000);
    for (auto& a : accounts) a->monthEnd();
    cout << "savings " << accounts[0]->getBalance() << endl;
    cout << "checking " << accounts[1]->getBalance() << endl;
    cout << "abstract " << is_abstract<Account>::value << endl;
    return 0;
}`,
    out: 'savings 101000\nchecking 49500\nabstract 1',
    checks: [uses('final[\\s\\S]*override', 'class Savings final … monthEnd() override')],
  }),
];
