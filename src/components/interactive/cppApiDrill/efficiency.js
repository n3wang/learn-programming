/** Check 2 — Efficiency and Techniques I (lessons 4–6). */
import {card, uses} from './cardHelpers';

const cpp = String.raw;

const INCLUDES = cpp`
#include <iostream>
#include <memory>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;`.trim();

export const CHALLENGES = [
  card({
    id: 'cpp2-memo', lesson: 'cpp-2', api: 'maps', title: 'Remember slow results',
    prompt: 'Write `int cachedSquare(int n)`: look in a `static unordered_map<int, int>` first, and call `slowSquare` **only when the answer is missing**. Store what it returns.',
    given: cpp`
${INCLUDES}

int calls = 0;
int slowSquare(int n) {
    calls++;
    return n * n;
}`,
    todo: 'int cachedSquare(int n)',
    solution: cpp`
int cachedSquare(int n) {
    static unordered_map<int, int> cache;
    auto it = cache.find(n);
    if (it != cache.end()) return it->second;
    return cache[n] = slowSquare(n);
}`,
    main: cpp`
int main() {
    int total = 0;
    for (int n : {4, 5, 4, 4, 5}) total += cachedSquare(n);
    cout << "total " << total << ", slow calls " << calls << endl;
    return 0;
}`,
    out: 'total 98, slow calls 2',
    checks: [uses('static\\s+(?:std::)?unordered_map', 'static unordered_map<int, int>')],
  }),
  card({
    id: 'cpp2-rvo', lesson: 'cpp-2', api: 'elision', title: 'Multiply without copies',
    prompt: 'Write `operator*` for `Rational` as a non-member. Return the result **by value**, built right in the `return` statement. Here copying is [[red:deleted]], so returning a named local does not compile.',
    given: cpp`
${INCLUDES}

struct Rational {
    int n, d;
    Rational(int num, int den) : n(num), d(den) {}
    Rational(const Rational&) = delete;
};`,
    todo: 'operator* for two Rational values',
    solution: cpp`
Rational operator*(const Rational& a, const Rational& b) {
    return Rational(a.n * b.n, a.d * b.d);
}`,
    main: cpp`
int main() {
    Rational half(1, 2), third(2, 3);
    Rational r = half * third;
    cout << r.n << "/" << r.d << endl;
    return 0;
}`,
    out: '2/6',
  }),
  card({
    id: 'cpp2-clone', lesson: 'cpp-2', api: 'unique', title: 'Copy a list of shapes',
    prompt: 'Write `copyAll(const vector<unique_ptr<Shape>>& in)`, which returns a new vector with a real copy of every shape. A `unique_ptr` cannot be copied, so call the **virtual** `clone()`.',
    given: cpp`
${INCLUDES}

struct Shape {
    virtual ~Shape() = default;
    virtual unique_ptr<Shape> clone() const = 0;
    virtual string name() const = 0;
};
struct Circle : Shape {
    unique_ptr<Shape> clone() const override { return make_unique<Circle>(*this); }
    string name() const override { return "circle"; }
};
struct Box : Shape {
    unique_ptr<Shape> clone() const override { return make_unique<Box>(*this); }
    string name() const override { return "box"; }
};`,
    todo: 'vector<unique_ptr<Shape>> copyAll(const vector<unique_ptr<Shape>>& in)',
    solution: cpp`
vector<unique_ptr<Shape>> copyAll(const vector<unique_ptr<Shape>>& in) {
    vector<unique_ptr<Shape>> out;
    for (const auto& s : in) out.push_back(s->clone());
    return out;
}`,
    main: cpp`
int main() {
    vector<unique_ptr<Shape>> shapes;
    shapes.push_back(make_unique<Circle>());
    shapes.push_back(make_unique<Box>());
    auto copies = copyAll(shapes);
    for (const auto& s : copies) cout << s->name() << endl;
    cout << "separate " << (copies[0] != shapes[0]) << endl;
    return 0;
}`,
    out: 'circle\nbox\nseparate 1',
    checks: [uses('->\\s*clone\\s*\\(', 's->clone()')],
  }),
  card({
    id: 'cpp2-cycle', lesson: 'cpp-2', api: 'shared', title: 'Break the cycle',
    prompt: 'Write `struct Node` with a `shared_ptr<Node> child` and a `parent` link that **does not own**, so the two nodes do not keep each other alive. The destructor prints `~Node`.',
    given: INCLUDES,
    todo: 'struct Node with child, parent and a destructor',
    solution: cpp`
struct Node {
    shared_ptr<Node> child;
    weak_ptr<Node> parent;
    ~Node() { cout << "~Node" << endl; }
};`,
    main: cpp`
int main() {
    {
        auto top = make_shared<Node>();
        top->child = make_shared<Node>();
        top->child->parent = top;
        cout << "owners of top " << top.use_count() << endl;
    }
    cout << "end" << endl;
    return 0;
}`,
    out: 'owners of top 1\n~Node\n~Node\nend',
    checks: [uses('weak_ptr<\\s*Node\\s*>', 'weak_ptr<Node> parent;')],
  }),
  card({
    id: 'cpp2-money', lesson: 'cpp-2', api: 'operators', title: 'Money arithmetic',
    prompt: 'Write two `operator+=` members, one for `Money` and one for plain cents (so [[green:no temporary]] is built). Then write two non-member `operator+` that take the left side by value and **reuse** `+=`.',
    given: cpp`
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;`,
    starter: cpp`
class Money {
public:
    long long cents;
    explicit Money(long long c) : cents(c) {}
    // TODO: two operator+= overloads
};

// TODO: two operator+ built on +=`,
    solution: cpp`
class Money {
public:
    long long cents;
    explicit Money(long long c) : cents(c) {}
    Money& operator+=(const Money& o) {
        cents += o.cents;
        return *this;
    }
    Money& operator+=(long long c) {
        cents += c;
        return *this;
    }
};

Money operator+(Money a, const Money& b) {
    a += b;
    return a;
}

Money operator+(Money a, long long c) {
    a += c;
    return a;
}`,
    main: cpp`
ostream& operator<<(ostream& os, const Money& m) {
    long long c = m.cents % 100;
    return os << "$" << m.cents / 100 << "." << (c < 10 ? "0" : "") << c;
}

int main() {
    Money price(1000), tax(250);
    Money total = price + tax;
    cout << total << endl;
    total += 125;
    cout << total << endl;
    cout << total + total + (-125) << endl;
    return 0;
}`,
    out: '$12.50\n$13.75\n$26.25',
    checks: [uses('explicit\\s+Money', 'keep the constructor explicit'), uses('a\\s*\\+=', 'a += b; return a;')],
  }),
  card({
    id: 'cpp2-logger', lesson: 'cpp-2', api: 'statics', title: 'Lazy singleton logger',
    prompt: 'Write a `Logger` that exists once and is built on **first use**: `instance()` holds a local `static`, the private constructor prints `Logger created`, copies are [[red:deleted]], and `log(msg)` numbers the lines from 1.',
    given: cpp`
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;`,
    starter: cpp`
class Logger {
public:
    // TODO
};`,
    solution: cpp`
class Logger {
    int lines = 0;
    Logger() { cout << "Logger created" << endl; }
public:
    static Logger& instance() {
        static Logger logger;
        return logger;
    }
    Logger(const Logger&) = delete;
    Logger& operator=(const Logger&) = delete;
    void log(const string& msg) {
        cout << ++lines << ": " << msg << endl;
    }
};`,
    main: cpp`
int main() {
    cout << "start" << endl;
    Logger::instance().log("boot");
    Logger::instance().log("ready");
    cout << "same object: " << (&Logger::instance() == &Logger::instance()) << endl;
    return 0;
}`,
    out: 'start\nLogger created\n1: boot\n2: ready\nsame object: 1',
    checks: [uses('static\\s+Logger\\s+\\w+\\s*;', 'static Logger logger; inside instance()')],
  }),
  card({
    id: 'cpp2-image', lesson: 'cpp-2', api: 'shared', title: 'Shared images, cached thumbnails',
    prompt: 'Copying a `Document` must not copy its image: hold a `shared_ptr<const Image>`. Render the thumbnail **once** and keep it in a `mutable` string. `owners()` returns the use count.',
    given: cpp`
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

struct Image {
    static int renders, copies;
    string file;
    explicit Image(string f) : file(std::move(f)) {}
    Image(const Image& o) : file(o.file) { copies++; }
    string render(int px) const {
        renders++;
        return "[" + file + " " + to_string(px) + "px]";
    }
};
int Image::renders = 0;
int Image::copies = 0;`,
    starter: cpp`
struct Document {
    Image image;                       // TODO: share it
    explicit Document(const string& file) : image(file) {}
    string thumbnail() const {
        return image.render(64);       // TODO: cache it
    }
    long owners() const { return 1; }  // TODO: use_count
};`,
    solution: cpp`
struct Document {
    shared_ptr<const Image> image;
    mutable string thumb;
    explicit Document(const string& file) : image(make_shared<const Image>(file)) {}
    string thumbnail() const {
        if (thumb.empty()) thumb = image->render(64);
        return thumb;
    }
    long owners() const { return image.use_count(); }
};`,
    main: cpp`
int main() {
    Document a("photo.jpg");
    vector<Document> copies(3, a);
    cout << "owners " << a.owners() << endl;
    string t;
    for (int round = 0; round < 2; round++) {
        t = a.thumbnail();
        for (const Document& d : copies) t = d.thumbnail();
    }
    cout << "thumb: " << t << endl;
    cout << "renders " << Image::renders << ", image copies " << Image::copies << endl;
    return 0;
}`,
    out: 'owners 4\nthumb: [photo.jpg 64px]\nrenders 4, image copies 0',
    checks: [uses('shared_ptr<\\s*const\\s+Image\\s*>', 'shared_ptr<const Image> image;'), uses('mutable', 'mutable string thumb;')],
  }),
];
