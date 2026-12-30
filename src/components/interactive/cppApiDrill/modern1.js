/** Check 4 — Types, Syntax & Promises (lessons 9–11, Effective Modern C++ Items 1–17). */
import {card, uses, avoids} from './cardHelpers';

const cpp = String.raw;

export const CHALLENGES = [
  card({
    id: 'cpp4-arraysize', lesson: 'cpp-4', api: 'deduce', title: 'Array size from the type',
    prompt: 'Write `arraySize`: given a built-in array it returns the [[green:length]] **at compile time**. Take the array by [[orange:reference]] so the compiler deduces both the element type and the length.',
    given: cpp`
#include <cstddef>
#include <iostream>
using namespace std;`,
    todo: 'the arraySize function template',
    solution: cpp`
template <typename T, size_t N>
constexpr size_t arraySize(T (&)[N]) noexcept {
    return N;
}`,
    main: cpp`
int main() {
    int keys[] = {1, 3, 5, 7};
    const char* names[] = {"a", "b"};
    int slots[arraySize(keys)];
    cout << arraySize(keys) << " " << arraySize(names) << " " << sizeof(slots) / sizeof(int) << endl;
    return 0;
}`,
    out: '4 2 4',
    checks: [uses('\\(\\s*&\\s*\\w*\\s*\\)\\s*\\[\\s*N', 'T (&)[N]'), uses('constexpr', 'constexpr')],
  }),
  card({
    id: 'cpp4-rangefor', lesson: 'cpp-4', api: 'deduce', title: 'No hidden copies',
    prompt: 'Write `totalLength`: add up the length of every `Name`. Loop with `auto` so that [[red:no Name is copied]] (the counter must stay 0).',
    given: cpp`
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Name {
    string text;
    static int copies;
    Name(const char* s) : text(s) {}
    Name(const Name& o) : text(o.text) { ++copies; }
    Name(Name&&) noexcept = default;
};
int Name::copies = 0;`,
    todo: 'int totalLength(const vector<Name>& v), using a range-for loop',
    solution: cpp`
int totalLength(const vector<Name>& v) {
    int total = 0;
    for (const auto& n : v) {
        total += static_cast<int>(n.text.size());
    }
    return total;
}`,
    main: cpp`
int main() {
    vector<Name> v;
    v.reserve(3);
    v.emplace_back("ab");
    v.emplace_back("cde");
    v.emplace_back("f");
    Name::copies = 0;
    int n = totalLength(v);
    cout << n << " " << Name::copies << endl;
    return 0;
}`,
    out: '6 0',
    checks: [uses('const\\s+auto\\s*&', 'const auto&'), avoids('for\\s*\\(\\s*(const\\s+)?Name\\s+\\w', 'a by-value Name')],
  }),
  card({
    id: 'cpp4-enum', lesson: 'cpp-4', api: 'enums', title: 'A scoped enum with a small type',
    prompt: 'Declare `enum class Color` with the values `Red`, `Green`, `Blue` stored in a [[blue:one-byte]] type, then write `colorName` returning each value as text. Scoped enumerators need `Color::`.',
    given: cpp`
#include <cstdint>
#include <iostream>
using namespace std;`,
    todo: 'the Color enumeration (Red, Green, Blue) and the colorName function',
    solution: cpp`
enum class Color : std::uint8_t { Red, Green, Blue };

const char* colorName(Color c) {
    switch (c) {
        case Color::Red: return "Red";
        case Color::Green: return "Green";
        case Color::Blue: return "Blue";
    }
    return "?";
}`,
    main: cpp`
int main() {
    cout << colorName(Color::Green) << " " << sizeof(Color) << endl;
    return 0;
}`,
    out: 'Green 1',
    checks: [uses('enum\\s+class\\s+Color\\s*:', 'enum class Color : type')],
  }),
  card({
    id: 'cpp4-delete', lesson: 'cpp-4', api: 'deleted', title: 'Move-only, on purpose',
    prompt: 'Write `Handle`: it holds a `vector<int> data` of `n` zeros (constructor `explicit Handle(size_t n)`). Make it [[red:impossible to copy]] with `= delete`, but keep it [[green:movable]] with `= default`.',
    given: cpp`
#include <cstddef>
#include <iostream>
#include <type_traits>
#include <vector>
using namespace std;`,
    todo: 'struct Handle: vector<int> data, explicit Handle(size_t), copy deleted, move defaulted',
    solution: cpp`
struct Handle {
    vector<int> data;
    explicit Handle(size_t n) : data(n) {}
    Handle(const Handle&) = delete;
    Handle& operator=(const Handle&) = delete;
    Handle(Handle&&) = default;
    Handle& operator=(Handle&&) = default;
};`,
    main: cpp`
int main() {
    Handle h(3);
    cout << "copyable " << is_copy_constructible<Handle>::value
         << " movable " << is_move_constructible<Handle>::value
         << " size " << h.data.size() << endl;
    return 0;
}`,
    out: 'copyable 0 movable 1 size 3',
    checks: [uses('=\\s*delete', '= delete'), uses('=\\s*default', '= default')],
  }),
  card({
    id: 'cpp4-noexcept', lesson: 'cpp-4', api: 'noexcept', title: 'A move that cannot throw',
    prompt: 'Write `Buffer`: a `vector<int> data` of `n` sevens (`explicit Buffer(size_t n)`), a copy constructor and a [[green:move constructor that promises not to throw]]. The library asks `is_nothrow_move_constructible` before it moves elements on growth.',
    given: cpp`
#include <cstddef>
#include <iostream>
#include <type_traits>
#include <utility>
#include <vector>
using namespace std;`,
    todo: 'struct Buffer with a size_t constructor, a copy constructor and a move constructor that cannot throw',
    solution: cpp`
struct Buffer {
    vector<int> data;
    explicit Buffer(size_t n) : data(n, 7) {}
    Buffer(const Buffer& o) : data(o.data) {}
    Buffer(Buffer&& o) noexcept : data(std::move(o.data)) {}
};`,
    main: cpp`
int main() {
    cout << "nothrow move " << is_nothrow_move_constructible<Buffer>::value << endl;
    vector<Buffer> v;
    v.reserve(1);
    v.emplace_back(3);
    v.emplace_back(4);
    cout << v[0].data.size() << " " << v[1].data.size() << endl;
    return 0;
}`,
    out: 'nothrow move 1\n3 4',
    checks: [uses('noexcept', 'noexcept')],
  }),
  card({
    id: 'cpp4-constexpr', lesson: 'cpp-4', api: 'constexpr', title: 'power() at compile time',
    prompt: 'Write `power(base, exp)` as a `constexpr` function that uses a [[blue:loop]] (allowed since C++14). The same function must work in an array bound and with a run-time value.',
    given: cpp`
#include <iostream>
using namespace std;`,
    todo: 'the power function, usable at compile time',
    solution: cpp`
constexpr int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; ++i) {
        result *= base;
    }
    return result;
}`,
    main: cpp`
int main() {
    constexpr int p = power(2, 10);
    int table[power(2, 3)];
    int runtime = 3;
    cout << p << " " << sizeof(table) / sizeof(int) << " " << power(runtime, 4) << endl;
    return 0;
}`,
    out: '1024 8 81',
    checks: [uses('constexpr\\s+int\\s+power', 'constexpr int power')],
  }),
  card({
    id: 'cpp4-mutable', lesson: 'cpp-4', api: 'mutable', title: 'A const cache',
    prompt: 'Write `Lazy`: `get() const` returns `x * x` and computes it only [[green:the first time]]; `computations() const` tells how often it was computed. The cache lives in a **const** function, so its members must be `mutable`.',
    given: cpp`
#include <iostream>
using namespace std;`,
    todo: 'class Lazy: explicit Lazy(int x), int get() const, int computations() const',
    solution: cpp`
class Lazy {
    int input_;
    mutable bool ready_ = false;
    mutable int cached_ = 0;
    mutable int computations_ = 0;
public:
    explicit Lazy(int x) : input_(x) {}
    int get() const {
        if (!ready_) {
            cached_ = input_ * input_;
            ready_ = true;
            ++computations_;
        }
        return cached_;
    }
    int computations() const { return computations_; }
};`,
    main: cpp`
int main() {
    const Lazy l(7);
    cout << l.get() << " " << l.get() << " " << l.computations() << endl;
    return 0;
}`,
    out: '49 49 1',
    checks: [uses('\\bmutable\\b', 'mutable')],
  }),
];
