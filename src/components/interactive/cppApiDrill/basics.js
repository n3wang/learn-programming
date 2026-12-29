/** Check 1 — Basics, Operators and Exceptions (lessons 1–3). */
import {avoids, card, uses} from './cardHelpers';

const cpp = String.raw;

const INCLUDES = cpp`
#include <iostream>
#include <memory>
#include <stdexcept>
#include <vector>
using namespace std;`.trim();

export const CHALLENGES = [
  card({
    id: 'cpp1-average', lesson: 'cpp-1', api: 'casts', title: 'Average without losing decimals',
    prompt: 'Write `double average(int total, int count)`. Dividing two `int` values [[red:drops the decimals]], so convert one with a **C++-style cast**.',
    given: INCLUDES,
    todo: 'double average(int total, int count)',
    solution: cpp`
double average(int total, int count) {
    return static_cast<double>(total) / count;
}`,
    main: cpp`
int main() {
    cout << average(7, 2) << endl;
    cout << average(10, 4) << endl;
    return 0;
}`,
    out: '3.5\n2.5',
    checks: [uses('static_cast<\\s*double\\s*>', 'static_cast<double>(…)')],
  }),
  card({
    id: 'cpp1-dynamic', lesson: 'cpp-1', api: 'casts', title: 'Total circle radius',
    prompt: 'Write `double totalRadius(const vector<unique_ptr<Shape>>& shapes)`. Use a cast that **checks the real type** and add up the radius of the [[blue:circles]] only.',
    given: cpp`
${INCLUDES}

struct Shape { virtual ~Shape() = default; };
struct Circle : Shape {
    double r;
    explicit Circle(double radius) : r(radius) {}
};
struct Square : Shape {};`,
    todo: 'double totalRadius(const vector<unique_ptr<Shape>>& shapes)',
    solution: cpp`
double totalRadius(const vector<unique_ptr<Shape>>& shapes) {
    double sum = 0;
    for (const auto& s : shapes) {
        if (const Circle* c = dynamic_cast<const Circle*>(s.get())) sum += c->r;
    }
    return sum;
}`,
    main: cpp`
int main() {
    vector<unique_ptr<Shape>> shapes;
    shapes.push_back(make_unique<Circle>(1.5));
    shapes.push_back(make_unique<Square>());
    shapes.push_back(make_unique<Circle>(2));
    cout << totalRadius(shapes) << endl;
    return 0;
}`,
    out: '3.5',
    checks: [uses('dynamic_cast<', 'dynamic_cast<const Circle*>(…)')],
  }),
  card({
    id: 'cpp1-postfix', lesson: 'cpp-1', api: 'operators', title: 'Both kinds of ++',
    prompt: 'Add both increments to `Counter`. Prefix adds 1 and returns `*this` [[orange:by reference]]. Postfix saves a copy, **calls the prefix version**, and returns the old value.',
    given: INCLUDES,
    starter: cpp`
struct Counter {
    int n = 0;
    // TODO: prefix ++ and postfix ++
};`,
    solution: cpp`
struct Counter {
    int n = 0;
    Counter& operator++() {
        ++n;
        return *this;
    }
    Counter operator++(int) {
        Counter old = *this;
        ++*this;
        return old;
    }
};`,
    main: cpp`
int main() {
    Counter c;
    cout << (c++).n << " " << c.n << endl;
    cout << (++c).n << " " << c.n << endl;
    return 0;
}`,
    out: '0 1\n2 2',
    checks: [uses('operator\\+\\+\\s*\\(\\s*int\\s*\\)', 'Counter operator++(int)')],
  }),
  card({
    id: 'cpp1-unique', lesson: 'cpp-1', api: 'unique', title: 'No leak when it throws',
    prompt: 'Write `void process(bool fail)`: create a `Widget` owned by a **smart pointer**, throw `runtime_error("failed")` when `fail` is true, otherwise print `done`. The widget must be freed [[green:either way]].',
    given: cpp`
${INCLUDES}

struct Widget {
    Widget() { cout << "+widget" << endl; }
    ~Widget() { cout << "-widget" << endl; }
};`,
    todo: 'void process(bool fail)',
    solution: cpp`
void process(bool fail) {
    auto w = make_unique<Widget>();
    if (fail) throw runtime_error("failed");
    cout << "done" << endl;
}`,
    main: cpp`
int main() {
    process(false);
    try {
        process(true);
    } catch (const exception& e) {
        cout << e.what() << endl;
    }
    return 0;
}`,
    out: '+widget\ndone\n-widget\n+widget\n-widget\nfailed',
    checks: [uses('unique_ptr|make_unique', 'make_unique<Widget>()'), avoids('\\bdelete\\b', 'delete')],
  }),
  card({
    id: 'cpp1-array', lesson: 'cpp-1', api: 'operators', title: 'Safe Array',
    prompt: 'Finish `IntArray`: make the constructor [[red:explicit]], let `operator[]` return a **reference** so `a[i] = x` works, and write `find(value)`, which returns a pointer to the first match or `nullptr`. Add `size()` too.',
    given: cpp`
#include <iostream>
#include <string>
#include <vector>
#include <memory>
using namespace std;`,
    starter: cpp`
class IntArray {
    vector<int> data;
public:
    IntArray(int size) : data(size, 0) {}
    // TODO: operator[], find, size
};`,
    solution: cpp`
class IntArray {
    vector<int> data;
public:
    explicit IntArray(int size) : data(size, 0) {}
    int& operator[](int i) { return data[i]; }
    const int* find(int value) const {
        for (const int& x : data) {
            if (x == value) return &x;
        }
        return nullptr;
    }
    int size() const { return static_cast<int>(data.size()); }
};`,
    main: cpp`
int main() {
    IntArray a(5);
    for (int i = 0; i < a.size(); i++) a[i] = i * i;
    for (int i = 0; i < a.size(); i++) cout << a[i] << (i + 1 < a.size() ? " " : "");
    cout << endl;
    const int* p = a.find(9);
    if (p) cout << "found 9 at index " << (p - &a[0]) << endl;
    if (!a.find(7)) cout << "7 not found" << endl;
    return 0;
}`,
    out: '0 1 4 9 16\nfound 9 at index 3\n7 not found',
    checks: [uses('explicit\\s+IntArray', 'explicit IntArray(int size)'), uses('int\\s*&\\s*operator\\[\\]', 'int& operator[](int i)')],
  }),
  card({
    id: 'cpp1-handle', lesson: 'cpp-1', api: 'raii', title: 'Movable file handle',
    prompt: 'Finish the RAII class `FileHandle`: the destructor closes the file **only if it still owns it** (the name is not empty), copying is [[red:deleted]], and the `noexcept` move takes the name and leaves the source empty.',
    given: cpp`
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

struct FakeFs {
    int openCount = 0;
    void open(const string& n) { openCount++; cout << "open " << n << endl; }
    void close(const string& n) { openCount--; cout << "close " << n << endl; }
} fs;`,
    starter: cpp`
class FileHandle {
    string name;
public:
    explicit FileHandle(const string& n) : name(n) { fs.open(name); }
    // TODO: destructor, no copies, noexcept move
};`,
    solution: cpp`
class FileHandle {
    string name;
public:
    explicit FileHandle(const string& n) : name(n) { fs.open(name); }
    ~FileHandle() {
        if (!name.empty()) fs.close(name);
    }
    FileHandle(const FileHandle&) = delete;
    FileHandle& operator=(const FileHandle&) = delete;
    FileHandle(FileHandle&& other) noexcept : name(std::move(other.name)) {
        other.name.clear();
    }
};`,
    main: cpp`
int main() {
    try {
        FileHandle a("a.txt");
        FileHandle b("b.txt");
        FileHandle owner(std::move(a));   // a is now empty
        throw runtime_error("work failed");
    } catch (const exception& e) {
        cout << e.what() << endl;
    }
    cout << "open files: " << fs.openCount << endl;
    return 0;
}`,
    out: 'open a.txt\nopen b.txt\nclose a.txt\nclose b.txt\nwork failed\nopen files: 0',
    checks: [uses('FileHandle\\s*\\(\\s*const\\s+FileHandle\\s*&\\s*\\)\\s*=\\s*delete', '= delete the copy constructor'), uses('FileHandle\\s*&&[^)]*\\)\\s*noexcept', 'FileHandle(FileHandle&& other) noexcept')],
  }),
  card({
    id: 'cpp1-report', lesson: 'cpp-1', api: 'exceptions', title: 'Error report',
    prompt: '`runAll` must survive a failing task. Catch `ValidationError` first and print `invalid: <what>`, then any `exception` by `const` reference as `error: <what>`, then **everything else** as `unknown`. Return how many tasks succeeded.',
    given: cpp`
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

struct ValidationError : runtime_error {
    using runtime_error::runtime_error;
};`,
    starter: cpp`
int runAll(const vector<void (*)()>& tasks) {
    int ok = 0;
    for (auto task : tasks) {
        task();            // TODO: handle errors per task
        ok++;
    }
    return ok;
}`,
    solution: cpp`
int runAll(const vector<void (*)()>& tasks) {
    int ok = 0;
    for (auto task : tasks) {
        try {
            task();
            ok++;
        } catch (const ValidationError& e) {
            cout << "invalid: " << e.what() << endl;
        } catch (const exception& e) {
            cout << "error: " << e.what() << endl;
        } catch (...) {
            cout << "unknown" << endl;
        }
    }
    return ok;
}`,
    main: cpp`
void good() { cout << "ok" << endl; }
void badAge() { throw ValidationError("age < 0"); }
void disk() { throw runtime_error("disk full"); }
void weird() { throw 42; }

int main() {
    vector<void (*)()> tasks = {good, badAge, disk, weird};
    int ok = runAll(tasks);
    cout << ok << " of " << tasks.size() << " succeeded" << endl;
    return 0;
}`,
    out: 'ok\ninvalid: age < 0\nerror: disk full\nunknown\n1 of 4 succeeded',
    checks: [uses('catch\\s*\\(\\s*const\\s+exception\\s*&', 'catch (const exception& e)')],
  }),
];
