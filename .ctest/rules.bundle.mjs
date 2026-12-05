// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/AngleKindNameSimulator.js
import React7 from "react";

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/shell/PlaceBoard.js
import React6, { useRef, useState } from "react";

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/shell/CEBlock.js
import React5 from "react";

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/ui/Box.js
import React from "react";

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/ui/sx.js
var SPACING = 8;
var COLORS = {
  "text.secondary": "var(--ifm-color-emphasis-700, #666)",
  "text.primary": "var(--ifm-font-color-base, #1c1e21)",
  divider: "var(--ifm-color-emphasis-300, #dadde1)",
  "grey.100": "#f5f5f5",
  "grey.200": "#eeeeee",
  "action.hover": "rgba(0, 0, 0, 0.04)",
  "primary.main": "var(--ifm-color-primary, #3578e5)"
};
var SPACING_KEYS = {
  m: ["margin"],
  mt: ["marginTop"],
  mb: ["marginBottom"],
  ml: ["marginLeft"],
  mr: ["marginRight"],
  mx: ["marginLeft", "marginRight"],
  my: ["marginTop", "marginBottom"],
  p: ["padding"],
  pt: ["paddingTop"],
  pb: ["paddingBottom"],
  pl: ["paddingLeft"],
  pr: ["paddingRight"],
  px: ["paddingLeft", "paddingRight"],
  py: ["paddingTop", "paddingBottom"],
  gap: ["gap"]
};
function resolveColor(val) {
  return typeof val === "string" ? COLORS[val] ?? val : val;
}
function spacing(val) {
  return typeof val === "number" ? `${val * SPACING}px` : val;
}
function sxToStyle(sx) {
  if (!sx) return void 0;
  if (Array.isArray(sx)) {
    return Object.assign({}, ...sx.map(sxToStyle).filter(Boolean));
  }
  const style = {};
  for (const [key, val] of Object.entries(sx)) {
    if (SPACING_KEYS[key]) {
      const px = spacing(val);
      for (const prop of SPACING_KEYS[key]) style[prop] = px;
      continue;
    }
    if (key === "bgcolor") {
      style.backgroundColor = resolveColor(val);
      continue;
    }
    if (key === "borderColor") {
      style.borderColor = resolveColor(val);
      continue;
    }
    if (key === "color" && typeof val === "string") {
      style.color = resolveColor(val);
      continue;
    }
    if (key === "backgroundColor" && typeof val === "string") {
      style.backgroundColor = resolveColor(val);
      continue;
    }
    style[key] = typeof val === "string" ? resolveColor(val) : val;
  }
  return style;
}
function mergeStyle(sx, style) {
  return { ...sxToStyle(sx), ...style };
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/ui/ui.module.css
var ui_default = {
  box: "ui_box",
  typography: "ui_typography",
  variantH5: "ui_variantH5",
  variantSubtitle1: "ui_variantSubtitle1",
  variantBody2: "ui_variantBody2",
  variantCaption: "ui_variantCaption",
  textSecondary: "ui_textSecondary",
  gutterBottom: "ui_gutterBottom",
  stack: "ui_stack",
  chip: "ui_chip",
  chipSmall: "ui_chipSmall",
  chipFilled: "ui_chipFilled",
  chipOutlined: "ui_chipOutlined",
  chipPrimary: "ui_chipPrimary",
  chipClickable: "ui_chipClickable",
  btn: "ui_btn",
  btnSmall: "ui_btnSmall",
  btnContained: "ui_btnContained",
  btnOutlined: "ui_btnOutlined",
  btnText: "ui_btnText",
  toggleGroup: "ui_toggleGroup",
  toggleBtn: "ui_toggleBtn",
  toggleBtnSmall: "ui_toggleBtnSmall",
  toggleBtnSelected: "ui_toggleBtnSelected",
  paper: "ui_paper",
  divider: "ui_divider",
  table: "ui_table",
  textField: "ui_textField",
  progress: "ui_progress",
  progressBar: "ui_progressBar",
  collapse: "ui_collapse",
  collapseHidden: "ui_collapseHidden",
  collapseOpen: "ui_collapseOpen",
  card: "ui_card",
  cardContent: "ui_cardContent",
  accordion: "ui_accordion",
  accordionSummary: "ui_accordionSummary",
  accordionDetails: "ui_accordionDetails",
  tabs: "ui_tabs",
  tab: "ui_tab",
  tabActive: "ui_tabActive",
  tabPanel: "ui_tabPanel",
  timeline: "ui_timeline",
  timelineItem: "ui_timelineItem",
  timelineSeparator: "ui_timelineSeparator",
  timelineDot: "ui_timelineDot",
  timelineConnector: "ui_timelineConnector",
  timelineContent: "ui_timelineContent",
  tooltipWrap: "ui_tooltipWrap"
};

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/ui/Box.js
import { jsx } from "react/jsx-runtime";
function Box({ component, sx, className, style, children, ...rest }) {
  const Tag = component || "div";
  return /* @__PURE__ */ jsx(
    Tag,
    {
      className: [ui_default.box, className].filter(Boolean).join(" ") || void 0,
      style: mergeStyle(sx, style),
      ...rest,
      children
    }
  );
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/ui/Paper.js
import React2 from "react";
import { jsx as jsx2 } from "react/jsx-runtime";
function Paper({ variant, sx, className, style, children, ...rest }) {
  return /* @__PURE__ */ jsx2(
    "div",
    {
      className: [ui_default.paper, className].filter(Boolean).join(" ") || void 0,
      style: mergeStyle(sx, style),
      ...rest,
      children
    }
  );
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/ui/Typography.js
import React3 from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var VARIANT_CLASS = {
  h5: ui_default.variantH5,
  subtitle1: ui_default.variantSubtitle1,
  body2: ui_default.variantBody2,
  caption: ui_default.variantCaption
};
var VARIANT_TAG = {
  h5: "h2",
  subtitle1: "h3",
  body2: "p",
  caption: "span"
};
function Typography({
  variant,
  color,
  gutterBottom,
  sx,
  component,
  className,
  style,
  display,
  children,
  ...rest
}) {
  const Tag = component || VARIANT_TAG[variant] || "p";
  const classes = [
    ui_default.typography,
    variant && VARIANT_CLASS[variant],
    color === "text.secondary" && ui_default.textSecondary,
    gutterBottom && ui_default.gutterBottom,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx3(
    Tag,
    {
      className: classes,
      style: mergeStyle(sx, { ...style, ...display ? { display } : {} }),
      ...rest,
      children
    }
  );
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/ui/Divider.js
import React4 from "react";
import { jsx as jsx4 } from "react/jsx-runtime";
function Divider({ sx, className, style, ...rest }) {
  return /* @__PURE__ */ jsx4(
    "hr",
    {
      className: [ui_default.divider, className].filter(Boolean).join(" ") || void 0,
      style: mergeStyle(sx, style),
      ...rest
    }
  );
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/shell/CEBlock.js
import { Fragment, jsx as jsx5, jsxs } from "react/jsx-runtime";
function CEBlock({ title, subtitle, children, legend, controls, headerAction }) {
  return /* @__PURE__ */ jsxs(Box, { sx: {
    border: "1px solid",
    borderColor: "divider",
    borderRadius: 2,
    overflow: "hidden",
    my: 2
  }, children: [
    /* @__PURE__ */ jsxs(Box, { sx: {
      px: 2,
      py: 1.5,
      backgroundColor: "grey.100",
      borderBottom: "1px solid",
      borderColor: "divider",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 1.5
    }, children: [
      /* @__PURE__ */ jsxs(Box, { sx: { minWidth: 0, flex: 1 }, children: [
        /* @__PURE__ */ jsx5(Typography, { variant: "subtitle1", sx: { fontWeight: 700, lineHeight: 1.2 }, children: title }),
        subtitle && /* @__PURE__ */ jsx5(Typography, { variant: "caption", color: "text.secondary", children: subtitle })
      ] }),
      headerAction ? /* @__PURE__ */ jsx5(Box, { sx: { flexShrink: 0, mt: 0.25 }, children: headerAction }) : null
    ] }),
    /* @__PURE__ */ jsxs(Box, { sx: { p: 2 }, children: [
      children,
      (legend || controls) && /* @__PURE__ */ jsxs(Box, { sx: { mt: 2, pt: 1.5, borderTop: "1px solid", borderColor: "divider" }, children: [
        legend,
        controls && /* @__PURE__ */ jsx5(Box, { sx: { mt: legend ? 1.5 : 0 }, children: controls })
      ] })
    ] })
  ] });
}
CEBlock.Section = function Section({ label, children, noPaper = false }) {
  const inner = /* @__PURE__ */ jsxs(Fragment, { children: [
    label && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx5(Typography, { variant: "caption", color: "text.secondary", sx: { fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }, children: label }),
      /* @__PURE__ */ jsx5(Divider, { sx: { mt: 0.5, mb: 1.5 } })
    ] }),
    children
  ] });
  if (noPaper) return /* @__PURE__ */ jsx5(Box, { sx: { mb: 2 }, children: inner });
  return /* @__PURE__ */ jsx5(Paper, { variant: "outlined", sx: { p: 2, mb: 2 }, children: inner });
};

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/shell/PlaceBoard.js
import { Fragment as Fragment2, jsx as jsx6, jsxs as jsxs2 } from "react/jsx-runtime";

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/AngleKindNameSimulator.js
import { jsx as jsx7 } from "react/jsx-runtime";
var KIND_CHIPS = [
  { id: "acute", group: "acute", label: "\u9510\u89D2" },
  { id: "right", group: "right", label: "\u76F4\u89D2" },
  { id: "obtuse", group: "obtuse", label: "\u949D\u89D2" },
  { id: "straight", group: "straight", label: "\u5E73\u89D2" },
  { id: "reflex", group: "reflex", label: "\u4F18\u89D2" },
  { id: "full", group: "full", label: "\u5468\u89D2" },
  { id: "comp", group: "comp", label: "\u4F59\u89D2" },
  { id: "supp", group: "supp", label: "\u8865\u89D2" }
];
function nameChips(...groups) {
  return KIND_CHIPS.filter((c) => groups.includes(c.group));
}
function boundChips(ids) {
  return ids.map((id) => ({ id, group: id, label: id === "0" ? "0\xB0" : `${id}\xB0` }));
}
function sayPage(deg, kind, lo, hi, note) {
  const extraBounds = ["0", "90", "180", "360"].filter((b) => b !== lo && b !== hi);
  return {
    lead: `${deg} \u7684\u89D2\u53EB\u4EC0\u4E48\u89D2\uFF1F\u7528\u300C\u2026\u2026\u662F\u4E00\u4E2A\u2026\u2026\u89D2\uFF0C\u56E0\u4E3A\u5B83\u5927\u4E8E\u2026\u2026\uFF0C\u5C0F\u4E8E\u2026\u2026\u300D\u6765\u8BF4\u3002`,
    note,
    chips: [...nameChips("acute", "right", "obtuse", "straight", "reflex", "full"), ...boundChips([lo, hi, ...extraBounds.slice(0, 2)])],
    rows: [
      {
        id: "kind",
        marker: "",
        left: `${deg} \u662F\u4E00\u4E2A`,
        right: "\u89D2",
        answer: kind,
        hint: `\u5148\u548C 90\xB0\u3001180\xB0\u3001360\xB0 \u6BD4\u5927\u5C0F\u3002`
      },
      {
        id: "lo",
        marker: "",
        left: "\u56E0\u4E3A\u5B83\u5927\u4E8E",
        right: "",
        answer: lo,
        hint: "\u4E0B\u754C\u662F\u8FD9\u4E00\u7C7B\u89D2\u5FC5\u987B\u8D85\u8FC7\u7684\u5EA6\u6570\u3002"
      },
      {
        id: "hi",
        marker: "",
        left: "\u5C0F\u4E8E",
        right: "",
        answer: hi,
        hint: "\u4E0A\u754C\u662F\u8FD9\u4E00\u7C7B\u89D2\u5230\u4E0D\u4E86\u7684\u5EA6\u6570\u3002"
      }
    ]
  };
}
var PAGES = [
  {
    lead: "\u9664\u4E86\u4F59\u89D2\u3001\u8865\u89D2\uFF08\u8BF4\u7684\u662F\u4E24\u4E2A\u89D2\u7684\u548C\uFF09\uFF0C\u8FD8\u53EF\u4EE5\u6309\u4E00\u4E2A\u89D2\u81EA\u5DF1\u7684\u5927\u5C0F\u8D77\u540D\u5B57\u3002\u628A\u540D\u79F0\u62D6\u5230\u5BF9\u5E94\u7684\u8303\u56F4\u3002",
    note: "\u9510\u3001\u76F4\u3001\u949D\u3001\u5E73\u3001\u4F18\u3001\u5468\u662F\u4E00\u4E2A\u89D2\u7684\u540D\u5B57\uFF1B\u4F59\u89D2\u3001\u8865\u89D2\u662F\u4E24\u4E2A\u89D2\u4E4B\u95F4\u7684\u5173\u7CFB\u3002",
    chips: KIND_CHIPS,
    rows: [
      {
        id: "acute",
        marker: "",
        left: "\u5927\u4E8E 0\xB0\u3001\u5C0F\u4E8E 90\xB0",
        right: "",
        answer: "acute",
        hint: "\u4E0D\u5230\u76F4\u89D2\uFF0C\u53EB\u9510\u89D2\u3002"
      },
      {
        id: "right",
        marker: "",
        left: "\u7B49\u4E8E 90\xB0",
        right: "",
        answer: "right",
        hint: "\u4E09\u89D2\u5C3A\u4E0A\u90A3\u53EA\u300C\u65B9\u7684\u300D\u89D2\u662F\u76F4\u89D2\u3002"
      },
      {
        id: "obtuse",
        marker: "",
        left: "\u5927\u4E8E 90\xB0\u3001\u5C0F\u4E8E 180\xB0",
        right: "",
        answer: "obtuse",
        hint: "\u6BD4\u76F4\u89D2\u5927\u3001\u6BD4\u5E73\u89D2\u5C0F\uFF0C\u53EB\u949D\u89D2\u3002"
      },
      {
        id: "straight",
        marker: "",
        left: "\u7B49\u4E8E 180\xB0",
        right: "",
        answer: "straight",
        hint: "\u4E24\u8FB9\u6210\u4E00\u6761\u76F4\u7EBF\uFF0C\u662F\u5E73\u89D2\u3002"
      },
      {
        id: "reflex",
        marker: "",
        left: "\u5927\u4E8E 180\xB0\u3001\u5C0F\u4E8E 360\xB0",
        right: "",
        answer: "reflex",
        hint: "\u6BD4\u5E73\u89D2\u5927\u3001\u4E0D\u5230\u4E00\u5468\uFF0C\u6709\u65F6\u53EB\u4F18\u89D2\u3002"
      },
      {
        id: "full",
        marker: "",
        left: "\u7B49\u4E8E 360\xB0",
        right: "",
        answer: "full",
        hint: "\u7EC8\u8FB9\u8F6C\u56DE\u59CB\u8FB9\uFF0C\u662F\u5468\u89D2\u3002"
      }
    ]
  },
  sayPage("120\xB0", "obtuse", "90", "180", "\u8BFE\u672C\u53E3\u5934\u7EC3\u4E60\uFF1A\u4E00\u767E\u4E8C\u5341\u5EA6\u662F\u4E00\u4E2A\u949D\u89D2\uFF0C\u56E0\u4E3A\u5B83\u5927\u4E8E 90\xB0\uFF0C\u5C0F\u4E8E 180\xB0\u3002"),
  sayPage("45\xB0", "acute", "0", "90", "\u4E0D\u5230\u76F4\u89D2\u7684\u89D2\u90FD\u662F\u9510\u89D2\u3002"),
  sayPage("210\xB0", "reflex", "180", "360", "\u8D85\u8FC7\u5E73\u89D2\u3001\u4E0D\u5230\u4E00\u5468\uFF0C\u53EB\u4F18\u89D2\u3002\u949F\u9762\u4E0A\u4ECE 12 \u8F6C\u5230 7 \u7684\u4F18\u89D2\u5C31\u662F\u8FD9\u4E00\u7C7B\u3002"),
  sayPage("270\xB0", "reflex", "180", "360", "270\xB0 \u4ECD\u5C0F\u4E8E 360\xB0\uFF0C\u6240\u4EE5\u662F\u4F18\u89D2\uFF0C\u4E0D\u662F\u5468\u89D2\u3002"),
  {
    lead: "\u4E5D\u5341\u5EA6\u3001\u4E00\u767E\u516B\u5341\u5EA6\u662F\u300C\u7B49\u4E8E\u300D\u67D0\u6761\u754C\u7EBF\uFF0C\u4E0D\u80FD\u518D\u8BF4\u5927\u4E8E\u3001\u5C0F\u4E8E\u3002",
    note: "\u76F4\u89D2\u3001\u5E73\u89D2\u3001\u5468\u89D2\u90FD\u843D\u5728\u754C\u7EBF\u4E0A\u3002",
    chips: [
      ...nameChips("acute", "right", "obtuse", "straight", "reflex", "full"),
      { id: "eq90", group: "eq90", label: "\u7B49\u4E8E 90\xB0" },
      { id: "eq180", group: "eq180", label: "\u7B49\u4E8E 180\xB0" },
      { id: "gt90", group: "gt90", label: "\u5927\u4E8E 90\xB0" },
      { id: "lt180", group: "lt180", label: "\u5C0F\u4E8E 180\xB0" }
    ],
    rows: [
      {
        id: "r90",
        marker: "",
        left: "90\xB0 \u662F\u4E00\u4E2A",
        right: "\u89D2",
        answer: "right",
        hint: "\u521A\u597D 90\xB0\uFF0C\u662F\u76F4\u89D2\u3002"
      },
      {
        id: "why90",
        marker: "",
        left: "\u56E0\u4E3A\u5B83",
        right: "",
        answer: "eq90",
        hint: "\u76F4\u89D2\u7684\u5B9A\u4E49\u662F\u7B49\u4E8E 90\xB0\uFF0C\u4E0D\u662F\u5927\u4E8E\u6216\u5C0F\u4E8E\u3002"
      },
      {
        id: "r180",
        marker: "",
        left: "180\xB0 \u662F\u4E00\u4E2A",
        right: "\u89D2",
        answer: "straight",
        hint: "\u521A\u597D 180\xB0\uFF0C\u662F\u5E73\u89D2\u3002"
      },
      {
        id: "why180",
        marker: "",
        left: "\u56E0\u4E3A\u5B83",
        right: "",
        answer: "eq180",
        hint: "\u5E73\u89D2\u7684\u5B9A\u4E49\u662F\u7B49\u4E8E 180\xB0\u3002"
      }
    ]
  }
];

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/DegreeUnitFillSimulator.js
import React8 from "react";
import { jsx as jsx8 } from "react/jsx-runtime";
var PAGES2 = [
  {
    lead: "\u5728\u5C0F\u5B66\uFF0C\u89D2\u662F\u600E\u6837\u5EA6\u91CF\u7684\uFF1F\u5EA6\u91CF\u89D2\u7684\u5E38\u7528\u5355\u4F4D\u662F\u4EC0\u4E48\uFF1F",
    note: "\u628A\u5361\u7247\u62D6\u8FDB\u7A7A\u4F4D\uFF08\u6216\u70B9\u9009\uFF09\u3002\u7A7A\u5FC3\u63D0\u793A\u5728\u8BFE\u672C\u91CC\u7528\u84DD\u8272\u6807\u51FA\u7684\u5173\u952E\u8BCD\u3002",
    chips: [
      { id: "protractor", label: "\u91CF\u89D2\u5668" },
      { id: "dms", label: "\u5EA6\u3001\u5206\u3001\u79D2" },
      { id: "full360", label: "\u628A\u4E00\u4E2A\u5468\u89D2 360 \u7B49\u5206" },
      { id: "deg60", label: "\u628A 1 \u5EA6\u7684\u89D2 60 \u7B49\u5206" },
      { id: "min60", label: "\u628A 1\u2032 \u7684\u89D2 60 \u7B49\u5206" },
      { id: "ruler", label: "\u76F4\u5C3A" },
      { id: "half180", label: "\u628A\u4E00\u4E2A\u5E73\u89D2 180 \u7B49\u5206" },
      { id: "dm", label: "\u5EA6\u3001\u5206" }
    ],
    rows: [
      {
        id: "tool",
        marker: "",
        left: "\u6211\u4EEC\u5E38\u7528",
        right: "\u91CF\u89D2",
        answer: "protractor",
        hint: "\u91CF\u89D2\u7528\u7684\u662F\u91CF\u89D2\u5668\u3002"
      },
      {
        id: "units",
        marker: "",
        left: "",
        right: "\u662F\u5E38\u7528\u7684\u89D2\u7684\u5EA6\u91CF\u5355\u4F4D",
        answer: "dms",
        hint: "\u5E38\u7528\u5355\u4F4D\u662F\u5EA6\u3001\u5206\u3001\u79D2\u3002"
      },
      {
        id: "degree",
        marker: "",
        left: "",
        right: "\uFF0C\u6BCF\u4E00\u4EFD\u5C31\u662F 1\xB0",
        answer: "full360",
        hint: "\u4E00\u5468\u89D2\u5206\u6210 360 \u4EFD\uFF0C\u6BCF\u4E00\u4EFD\u662F 1\xB0\u3002"
      },
      {
        id: "minute",
        marker: "",
        left: "",
        right: "\uFF0C\u6BCF\u4E00\u4EFD\u53EB\u4F5C 1\u2032",
        answer: "deg60",
        hint: "1\xB0 \u518D 60 \u7B49\u5206\uFF0C\u5F97\u5230 1\u2032\u3002"
      },
      {
        id: "second",
        marker: "",
        left: "",
        right: "\uFF0C\u6BCF\u4E00\u4EFD\u53EB\u4F5C 1\u2033",
        answer: "min60",
        hint: "1\u2032 \u518D 60 \u7B49\u5206\uFF0C\u5F97\u5230 1\u2033\u3002"
      }
    ]
  },
  {
    lead: "\u5199\u51FA\u5EA6\u3001\u5206\u3001\u79D2\u4E4B\u95F4\u7684\u6362\u7B97\u3002",
    note: "\u4E24\u4E2A\u300C60\u300D\u53EF\u4EE5\u4E92\u6362\u3002\u5E73\u89D2\u662F\u5468\u89D2\u7684\u4E00\u534A\u3002",
    chips: [
      { id: "n360", group: "360", label: "360" },
      { id: "n180", group: "180", label: "180" },
      { id: "n60a", group: "60", label: "60" },
      { id: "n60b", group: "60", label: "60" },
      { id: "n90", group: "90", label: "90" },
      { id: "n100", group: "100", label: "100" }
    ],
    rows: [
      {
        id: "full",
        marker: "\uFF081\uFF09",
        left: "1 \u5468\u89D2 =",
        right: "\xB0",
        answer: "360",
        hint: "\u628A\u5468\u89D2 360 \u7B49\u5206\uFF0C\u6BCF\u4E00\u4EFD\u662F 1\xB0\u3002"
      },
      {
        id: "straight",
        marker: "\uFF082\uFF09",
        left: "1 \u5E73\u89D2 =",
        right: "\xB0",
        answer: "180",
        hint: "\u5E73\u89D2\u662F\u5468\u89D2\u7684\u4E00\u534A\uFF0C180\xB0\u3002"
      },
      {
        id: "deg",
        marker: "\uFF083\uFF09",
        left: "1\xB0 =",
        right: "\u2032",
        answer: "60",
        hint: "1\xB0 = 60\u2032\uFF08\u516D\u5341\u8FDB\u5236\uFF09\u3002"
      },
      {
        id: "min",
        marker: "\uFF084\uFF09",
        left: "1\u2032 =",
        right: "\u2033",
        answer: "60",
        hint: "1\u2032 = 60\u2033\uFF08\u516D\u5341\u8FDB\u5236\uFF09\u3002"
      }
    ]
  }
];

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/InequalityCompareSignSimulator.js
import React9 from "react";
import { jsx as jsx9 } from "react/jsx-runtime";
function signs(gt, lt) {
  const chips = [];
  for (let i = 0; i < gt; i += 1) chips.push({ id: `gt${i}`, group: "gt", label: ">" });
  for (let i = 0; i < lt; i += 1) chips.push({ id: `lt${i}`, group: "lt", label: "<" });
  return chips;
}
var PAGES3 = [
  {
    lead: "\u5DF2\u77E5 a < b\uFF0C\u7528\u300C<\u300D\u6216\u300C>\u300D\u586B\u7A7A\u3002",
    note: "a \u6BD4 b \u5C0F\u3002\u52A0\u540C\u4E00\u4E2A\u6570\u3001\u4E58\u6B63\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\uFF1B\u4E58\u8D1F\u6570\uFF0C\u65B9\u5411\u6539\u53D8\u3002",
    chips: signs(3, 3),
    rows: [
      {
        id: "add",
        marker: "\uFF081\uFF09",
        left: "a + 9",
        right: "b + 9",
        answer: "lt",
        hint: "\u4E24\u8FB9\u52A0 9\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002"
      },
      {
        id: "neg",
        marker: "\uFF082\uFF09",
        left: "\u2212(2/3)a",
        right: "\u2212(2/3)b",
        answer: "gt",
        hint: "\u22122/3 \u662F\u8D1F\u6570\uFF0C\u65B9\u5411\u6539\u53D8\u3002"
      },
      {
        id: "root",
        marker: "\uFF083\uFF09",
        left: "\u221A2 a",
        right: "\u221A2 b",
        answer: "lt",
        hint: "\u221A2 \u662F\u6B63\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002"
      },
      {
        id: "mix",
        marker: "\uFF084\uFF09",
        left: "3a \u2212 1.7",
        right: "3b \u2212 1.7",
        answer: "lt",
        hint: "\u5148\u4E58\u6B63\u6570 3\uFF0C\u518D\u51CF 1.7\uFF0C\u65B9\u5411\u90FD\u4E0D\u53D8\u3002"
      },
      {
        id: "flip",
        marker: "\uFF085\uFF09",
        left: "\u221A3 \u2212 2a",
        right: "\u221A3 \u2212 2b",
        answer: "gt",
        hint: "\u5148\u4E58 \u22122\uFF0C\u65B9\u5411\u6539\u53D8\uFF1B\u518D\u52A0 \u221A3\uFF0C\u4E0D\u518D\u53D8\u3002"
      }
    ]
  }
];

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/InequalityPropertyPlaceSimulator.js
import React10 from "react";
import { jsx as jsx10 } from "react/jsx-runtime";
var RULES = [
  { id: "p1", group: "p1", label: ">", detail: "\u6027\u8D28 1 \xB7 \u65B9\u5411\u4E0D\u53D8" },
  { id: "p2", group: "p2", label: ">", detail: "\u6027\u8D28 2 \xB7 \u65B9\u5411\u4E0D\u53D8" },
  { id: "p3", group: "p3", label: "<", detail: "\u6027\u8D28 3 \xB7 \u65B9\u5411\u6539\u53D8" }
];
var lead = "\u8BBE a > b\uFF0C\u7528\u300C<\u300D\u6216\u300C>\u300D\u586B\u7A7A\uFF0C\u5E76\u8BF4\u660E\u4F9D\u636E\u54EA\u6761\u6027\u8D28\u3002";
function signChips(gt, lt) {
  const chips = [];
  for (let i = 0; i < gt; i += 1) chips.push({ id: `gt${i}`, group: "gt", label: ">" });
  for (let i = 0; i < lt; i += 1) chips.push({ id: `lt${i}`, group: "lt", label: "<" });
  chips.push(
    { id: "p1", group: "p1", label: "\u6027\u8D28 1", detail: "\u65B9\u5411\u4E0D\u53D8" },
    { id: "p2", group: "p2", label: "\u6027\u8D28 2", detail: "\u65B9\u5411\u4E0D\u53D8" },
    { id: "p3", group: "p3", label: "\u6027\u8D28 3", detail: "\u65B9\u5411\u6539\u53D8" }
  );
  return chips;
}
var PAGES4 = [
  {
    lead,
    note: "\u7B2C\uFF081\uFF09\u95EE\u5DF2\u7ECF\u586B\u597D\u3002\u628A\u6027\u8D28\u62D6\u5230\u540E\u9762\u7684\u7A7A\u4F4D\u3002",
    chips: RULES,
    rows: [
      { id: "ex", marker: "\uFF081\uFF09", left: "a \u2212 3", right: "b \u2212 3", given: { label: ">", detail: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 1" } },
      { id: "pos", marker: "\uFF082\uFF09", left: "10a", right: "10b", answer: "p2", hint: "\u4E58\u6B63\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002" },
      { id: "neg", marker: "\uFF083\uFF09", left: "\u22129a", right: "\u22129b", answer: "p3", hint: "\u4E58\u8D1F\u6570\uFF0C\u65B9\u5411\u6539\u53D8\u3002" }
    ]
  },
  {
    lead,
    note: "\u7B2C\uFF081\uFF09\u95EE\u5DF2\u7ECF\u586B\u597D\u3002\u628A\u6027\u8D28\u62D6\u5230\u540E\u9762\u7684\u7A7A\u4F4D\u3002",
    chips: RULES,
    rows: [
      { id: "ex", marker: "\uFF081\uFF09", left: "\u22122a", right: "\u22122b", given: { label: "<", detail: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 3" } },
      { id: "add", marker: "\uFF082\uFF09", left: "a + 5", right: "b + 5", answer: "p1", hint: "\u4E24\u8FB9\u52A0\u540C\u4E00\u4E2A\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002" },
      { id: "div", marker: "\uFF083\uFF09", left: "a / 4", right: "b / 4", answer: "p2", hint: "\u9664\u4EE5\u6B63\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002" }
    ]
  },
  {
    lead,
    note: "\u7B2C\uFF081\uFF09\u95EE\u5DF2\u7ECF\u586B\u597D\u3002\u628A\u6027\u8D28\u62D6\u5230\u540E\u9762\u7684\u7A7A\u4F4D\u3002",
    chips: RULES,
    rows: [
      { id: "ex", marker: "\uFF081\uFF09", left: "3a", right: "3b", given: { label: ">", detail: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 2" } },
      { id: "sub", marker: "\uFF082\uFF09", left: "a \u2212 8", right: "b \u2212 8", answer: "p1", hint: "\u4E24\u8FB9\u51CF\u540C\u4E00\u4E2A\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002" },
      { id: "neg", marker: "\uFF083\uFF09", left: "\u22125a", right: "\u22125b", answer: "p3", hint: "\u4E58\u8D1F\u6570\uFF0C\u65B9\u5411\u6539\u53D8\u3002" }
    ]
  },
  {
    lead,
    note: "\u7B2C\uFF084\uFF09\u95EE\u5DF2\u7ECF\u586B\u597D\u3002\uFF085\uFF09\u8981\u5148\u5904\u7406 \u22123.5\uFF0C\u518D\u770B\u52A0 1\u3002",
    chips: signChips(1, 2),
    rows: [
      {
        id: "ex",
        marker: "\uFF084\uFF09",
        left: "a/2",
        right: "b/2",
        given: { label: ">" },
        paren: { given: { label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 2" } }
      },
      {
        id: "final",
        marker: "\uFF085\uFF09",
        left: "\u22123.5a + 1",
        right: "\u22123.5b + 1",
        answer: "lt",
        hint: "\u65B9\u5411\u5DF2\u7ECF\u5728\u4E58 \u22123.5 \u65F6\u6539\u53D8\u4E86\uFF0C\u518D\u52A0 1 \u4E0D\u518D\u53D8\u3002",
        paren: { answer: "p1", hint: "\u4E24\u8FB9\u52A0 1\uFF0C\u7528\u6027\u8D28 1\u3002" }
      },
      {
        id: "mid",
        marker: "\u56E0\u4E3A",
        follow: true,
        left: "\u22123.5a",
        right: "\u22123.5b",
        answer: "lt",
        hint: "\u22123.5 \u662F\u8D1F\u6570\uFF0C\u65B9\u5411\u6539\u53D8\u3002",
        paren: { answer: "p3", hint: "\u4E58\u8D1F\u6570\uFF0C\u7528\u6027\u8D28 3\u3002" }
      }
    ]
  },
  {
    lead,
    note: "\u5148\u770B\u7CFB\u6570\u662F\u4E0D\u662F\u8D1F\u6570\uFF0C\u518D\u770B\u540E\u9762\u52A0\u7684\u6570\u3002",
    chips: signChips(1, 2),
    rows: [
      {
        id: "ex",
        marker: "\uFF081\uFF09",
        left: "a \u2212 6",
        right: "b \u2212 6",
        given: { label: ">" },
        paren: { given: { label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 1" } }
      },
      {
        id: "final",
        marker: "\uFF082\uFF09",
        left: "\u22124a \u2212 1",
        right: "\u22124b \u2212 1",
        answer: "lt",
        hint: "\u4E58 \u22124 \u5DF2\u7ECF\u628A\u65B9\u5411\u53CD\u8FC7\u6765\u4E86\uFF0C\u518D\u51CF 1 \u4E0D\u518D\u53D8\u3002",
        paren: { answer: "p1", hint: "\u4E24\u8FB9\u51CF 1\uFF0C\u7528\u6027\u8D28 1\u3002" }
      },
      {
        id: "mid",
        marker: "\u56E0\u4E3A",
        follow: true,
        left: "\u22124a",
        right: "\u22124b",
        answer: "lt",
        hint: "\u22124 \u662F\u8D1F\u6570\uFF0C\u65B9\u5411\u6539\u53D8\u3002",
        paren: { answer: "p3", hint: "\u4E58\u8D1F\u6570\uFF0C\u7528\u6027\u8D28 3\u3002" }
      }
    ]
  },
  {
    lead,
    note: "\u5148\u770B\u9664\u4EE5\u7684\u6570\u662F\u4E0D\u662F\u6B63\u6570\uFF0C\u518D\u770B\u540E\u9762\u52A0\u7684\u6570\u3002",
    chips: signChips(2, 1),
    rows: [
      {
        id: "ex",
        marker: "\uFF081\uFF09",
        left: "\u2212a",
        right: "\u2212b",
        given: { label: "<" },
        paren: { given: { label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 3" } }
      },
      {
        id: "final",
        marker: "\uFF082\uFF09",
        left: "a/2 + 1",
        right: "b/2 + 1",
        answer: "gt",
        hint: "\u9664\u4EE5 2 \u65B9\u5411\u4E0D\u53D8\uFF0C\u518D\u52A0 1 \u4E5F\u4E0D\u53D8\u3002",
        paren: { answer: "p1", hint: "\u4E24\u8FB9\u52A0 1\uFF0C\u7528\u6027\u8D28 1\u3002" }
      },
      {
        id: "mid",
        marker: "\u56E0\u4E3A",
        follow: true,
        left: "a/2",
        right: "b/2",
        answer: "gt",
        hint: "2 \u662F\u6B63\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002",
        paren: { answer: "p2", hint: "\u9664\u4EE5\u6B63\u6570\uFF0C\u7528\u6027\u8D28 2\u3002" }
      }
    ]
  }
];

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/interactive/InequalityPropertyResultSimulator.js
import React11 from "react";
import { jsx as jsx11 } from "react/jsx-runtime";
var lead2 = "\u6839\u636E\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28\u586B\u7A7A\uFF0C\u5E76\u8BF4\u660E\u7406\u7531\u3002";
function resultChips(correct, wrongs) {
  return [
    { id: "ok", group: "ok", label: correct },
    ...wrongs.map((label, index) => ({ id: `w${index}`, group: `w${index}`, label })),
    { id: "p2", group: "p2", label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 2" },
    { id: "p3", group: "p3", label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 3" }
  ];
}
var PAGES5 = [
  {
    lead: lead2,
    note: "\u7B2C\uFF083\uFF09\u95EE\u5DF2\u7ECF\u586B\u597D\u3002\u7B2C\uFF084\uFF09\u95EE\u7684\u4E58\u6570\u662F\u8D1F\u6570\u3002",
    chips: resultChips("x < \u22128/7", ["x > \u22128/7", "x < 8/7"]),
    rows: [
      {
        id: "ex",
        marker: "\uFF083\uFF09",
        sentence: "(3/5)m > 2\uFF0C\u4E24\u8FB9\u90FD\u9664\u4EE5 3/5\uFF0C\u5F97",
        given: { label: "m > 10/3" },
        paren: { given: { label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 2" } }
      },
      {
        id: "q",
        marker: "\uFF084\uFF09",
        sentence: "\u2212(7/8)x > 1\uFF0C\u4E24\u8FB9\u90FD\u4E58 \u22128/7\uFF0C\u5F97",
        answer: "ok",
        hint: "\u22128/7 \u662F\u8D1F\u6570\uFF0C\u4E0D\u7B49\u53F7\u8981\u53CD\u8FC7\u6765\u3002\u53F3\u8FB9\u662F 1 \xD7 (\u22128/7)\u3002",
        paren: { answer: "p3", hint: "\u4E58\u8D1F\u6570\uFF0C\u7528\u6027\u8D28 3\u3002" }
      }
    ]
  },
  {
    lead: lead2,
    note: "\u9664\u4EE5\u8D1F\u6570\u65F6\uFF0C\u4E0D\u7B49\u53F7\u65B9\u5411\u6539\u53D8\u3002",
    chips: resultChips("y > \u22125", ["y < \u22125", "y > 5"]),
    rows: [
      {
        id: "ex",
        marker: "\uFF081\uFF09",
        sentence: "5y < 20\uFF0C\u4E24\u8FB9\u90FD\u9664\u4EE5 5\uFF0C\u5F97",
        given: { label: "y < 4" },
        paren: { given: { label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 2" } }
      },
      {
        id: "q",
        marker: "\uFF082\uFF09",
        sentence: "\u22124y < 20\uFF0C\u4E24\u8FB9\u90FD\u9664\u4EE5 \u22124\uFF0C\u5F97",
        answer: "ok",
        hint: "\u22124 \u662F\u8D1F\u6570\uFF0C20 \xF7 (\u22124) = \u22125\uFF0C\u4E0D\u7B49\u53F7\u8981\u53CD\u8FC7\u6765\u3002",
        paren: { answer: "p3", hint: "\u9664\u4EE5\u8D1F\u6570\uFF0C\u7528\u6027\u8D28 3\u3002" }
      }
    ]
  },
  {
    lead: lead2,
    note: "\u4E58\u4E00\u4E2A\u6570\uFF0C\u7B49\u4E8E\u9664\u4EE5\u5B83\u7684\u5012\u6570\u3002\u5148\u770B\u8FD9\u4E2A\u6570\u7684\u7B26\u53F7\u3002",
    chips: resultChips("b < \u22128", ["b > \u22128", "b < 8"]),
    rows: [
      {
        id: "ex",
        marker: "\uFF081\uFF09",
        sentence: "(2/3)a < 4\uFF0C\u4E24\u8FB9\u90FD\u4E58 3/2\uFF0C\u5F97",
        given: { label: "a < 6" },
        paren: { given: { label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 2" } }
      },
      {
        id: "q",
        marker: "\uFF082\uFF09",
        sentence: "\u2212(3/4)b > 6\uFF0C\u4E24\u8FB9\u90FD\u4E58 \u22124/3\uFF0C\u5F97",
        answer: "ok",
        hint: "\u22124/3 \u662F\u8D1F\u6570\uFF0C6 \xD7 (\u22124/3) = \u22128\uFF0C\u4E0D\u7B49\u53F7\u8981\u53CD\u8FC7\u6765\u3002",
        paren: { answer: "p3", hint: "\u4E58\u8D1F\u6570\uFF0C\u7528\u6027\u8D28 3\u3002" }
      }
    ]
  },
  {
    lead: lead2,
    note: "\u8FD9\u4E00\u9898\u7684\u9664\u6570\u662F\u6B63\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002",
    chips: resultChips("n > \u22125/2", ["n < \u22125/2", "n > 5/2"]),
    rows: [
      {
        id: "ex",
        marker: "\uFF081\uFF09",
        sentence: "\u22122m < 6\uFF0C\u4E24\u8FB9\u90FD\u9664\u4EE5 \u22122\uFF0C\u5F97",
        given: { label: "m > \u22123" },
        paren: { given: { label: "\u4E0D\u7B49\u5F0F\u7684\u6027\u8D28 3" } }
      },
      {
        id: "q",
        marker: "\uFF082\uFF09",
        sentence: "(4/5)n > \u22122\uFF0C\u4E24\u8FB9\u90FD\u9664\u4EE5 4/5\uFF0C\u5F97",
        answer: "ok",
        hint: "4/5 \u662F\u6B63\u6570\uFF0C\u65B9\u5411\u4E0D\u53D8\u3002\u22122 \xF7 (4/5) = \u22125/2\u3002",
        paren: { answer: "p2", hint: "\u9664\u4EE5\u6B63\u6570\uFF0C\u7528\u6027\u8D28 2\u3002" }
      }
    ]
  }
];

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/BetsAndWagers/placePack.js
var BLANK = "\uFF3F\uFF3F";
var MAX_OPTIONS = 12;
var SOURCES = [
  { id: "angle-kind", pages: PAGES },
  { id: "degree-units", pages: PAGES2 },
  { id: "compare-sign", pages: PAGES3 },
  { id: "property-place", pages: PAGES4 },
  { id: "property-result", pages: PAGES5 }
];
var chipKey = (chip) => chip.group || chip.id;
function optionsFor(page) {
  const seen = /* @__PURE__ */ new Map();
  for (const chip of page.chips) {
    const key = chipKey(chip);
    if (!seen.has(key)) seen.set(key, { key, label: chip.label, detail: chip.detail || "" });
  }
  return [...seen.values()];
}
function labelOf(page, key) {
  const chip = page.chips.find((c) => chipKey(c) === key);
  return chip ? chip.label : "";
}
function statement(row, page, blankIn) {
  const main = blankIn === "main" ? BLANK : row.given && row.given.label || labelOf(page, row.answer);
  const body = row.sentence ? `${row.sentence} ${main}` : [row.marker, row.left, main, row.right].filter(Boolean).join(" ");
  if (blankIn === "paren") return `${body}\uFF08${BLANK}\uFF09`;
  return row.follow ? `${body} ${row.follow}` : body;
}
function buildQuestions() {
  const questions = [];
  for (const source of SOURCES) {
    source.pages.forEach((page, pageIndex) => {
      const options = optionsFor(page);
      if (options.length < 2 || options.length > MAX_OPTIONS) return;
      for (const row of page.rows) {
        const blanks = [];
        if (!row.given && row.answer) blanks.push({ where: "main", answer: row.answer, hint: row.hint });
        if (row.paren && !row.paren.given && row.paren.answer) {
          blanks.push({ where: "paren", answer: row.paren.answer, hint: row.paren.hint });
        }
        for (const blank of blanks) {
          if (!options.some((o) => o.key === blank.answer)) continue;
          const text = `${page.lead}
${statement(row, page, blank.where)}`;
          questions.push({
            id: `place-${source.id}-${pageIndex}-${row.id}-${blank.where}`,
            type: "place",
            text,
            textZh: text,
            options,
            answer: blank.answer,
            hint: blank.hint || "",
            unit: "",
            unitZh: ""
          });
        }
      }
    });
  }
  return questions;
}
var placePack = {
  id: "place",
  title: "Place it (Chinese)",
  titleZh: "\u653E\u7F6E\u9898",
  questions: buildQuestions()
};

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/BetsAndWagers/cubesPack.js
var bandLo = 100;
var bandHi = 300;
var inBand = (n) => n >= bandLo && n <= bandHi;
var REDUCTION = /* @__PURE__ */ new Set([
  "holes",
  "wells",
  "arcade",
  "checker",
  "cutout",
  "corner",
  "trench",
  "slots",
  "frame"
]);
var STAGES = [
  ["s1", ["rect", "blocks", "platform"], 5, 100, 220],
  ["s2", ["stairs", "pyramid", "ridge"], 5, 100, 250],
  ["s3", ["city", "skyline"], 5, 120, 280],
  ["s4", ["labyrinth", "spiral", "frame"], 5, 120, 300],
  ["s5", ["city", "wells", "holes", "skyline"], 5, 140, 320],
  ["s6", ["labyrinth", "cutout", "spiral", "trench", "platform"], 5, 200, 450],
  ["s7", ["city", "corner", "slots", "arcade", "checker", "ridge"], 5, 250, 600]
];
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var r = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
function empty(cols, rows) {
  return Array.from({ length: rows }, () => Array(cols).fill(0));
}
function raiseRect(h, x0, z0, w, d, height) {
  for (let z = z0; z < z0 + d; z++) {
    for (let x = x0; x < x0 + w; x++) {
      if (h[z] && x >= 0 && x < h[z].length) h[z][x] = Math.max(h[z][x], height);
    }
  }
}
function trim(heights) {
  let z0 = 0;
  let z1 = heights.length - 1;
  let x0 = 0;
  let x1 = (heights[0]?.length ?? 1) - 1;
  while (z0 <= z1 && heights[z0].every((v) => v === 0)) z0++;
  while (z1 >= z0 && heights[z1].every((v) => v === 0)) z1--;
  while (x0 <= x1 && heights.every((row) => (row[x0] ?? 0) === 0)) x0++;
  while (x1 >= x0 && heights.every((row) => (row[x1] ?? 0) === 0)) x1--;
  if (z0 > z1 || x0 > x1) return [[0]];
  return heights.slice(z0, z1 + 1).map((row) => row.slice(x0, x1 + 1));
}
function makeRect(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const w = r(rng, 5, 12);
    const d = r(rng, 5, 12);
    const h = r(rng, 2, 6);
    const n = w * d * h;
    if (!inBand(n)) continue;
    const heights = empty(w, d);
    raiseRect(heights, 0, 0, w, d, h);
    return heights;
  }
  return null;
}
function makeStairs(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const steps = r(rng, 4, 10);
    const tread = r(rng, 1, 3);
    const rise = r(rng, 1, 2);
    const depth = r(rng, 4, 10);
    const n = depth * tread * rise * steps * (steps + 1) / 2;
    if (!inBand(n)) continue;
    const w = steps * tread;
    const heights = empty(w, depth);
    for (let s = 0; s < steps; s++) {
      raiseRect(heights, s * tread, 0, tread, depth, (s + 1) * rise);
    }
    return heights;
  }
  return null;
}
function makePyramid(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const n = r(rng, 7, 13);
    let total = 0;
    const m = Math.floor(n / 2) + 1;
    for (let k = 0; k < m; k++) total += (n - 2 * k) ** 2;
    if (!inBand(total)) continue;
    const heights = empty(n, n);
    for (let z = 0; z < n; z++) {
      for (let x = 0; x < n; x++) {
        heights[z][x] = Math.min(x, z, n - 1 - x, n - 1 - z) + 1;
      }
    }
    return heights;
  }
  return null;
}
function makeRidge(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const w = r(rng, 7, 15);
    const depth = r(rng, 4, 10);
    const peak = r(rng, 3, Math.min(6, Math.ceil(w / 2)));
    const heights = empty(w, depth);
    let total = 0;
    for (let x = 0; x < w; x++) {
      const h = Math.min(x + 1, w - x, peak);
      total += h * depth;
      for (let z = 0; z < depth; z++) heights[z][x] = h;
    }
    if (!inBand(total)) continue;
    return heights;
  }
  return null;
}
function makeBlocks(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const count = r(rng, 2, 5);
    const bw = r(rng, 2, 5);
    const bd = r(rng, 2, 6);
    const bh = r(rng, 2, 6);
    const gap = r(rng, 1, 2);
    const n = count * bw * bd * bh;
    if (!inBand(n)) continue;
    const w = count * bw + (count - 1) * gap;
    const heights = empty(w, bd);
    for (let i = 0; i < count; i++) {
      raiseRect(heights, i * (bw + gap), 0, bw, bd, bh);
    }
    return heights;
  }
  return null;
}
function makePlatform(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const baseW = r(rng, 6, 14);
    const baseD = r(rng, 5, 12);
    const h1 = r(rng, 1, 3);
    const topW = r(rng, Math.max(2, Math.floor(baseW / 3)), Math.floor(baseW * 0.7));
    const topD = r(rng, Math.max(2, Math.floor(baseD / 3)), Math.floor(baseD * 0.7));
    const h2 = r(rng, 1, 5);
    if (topW < 2 || topD < 2) continue;
    const n = baseW * baseD * h1 + topW * topD * h2;
    if (!inBand(n)) continue;
    const heights = empty(baseW, baseD);
    raiseRect(heights, 0, 0, baseW, baseD, h1);
    const x0 = Math.floor((baseW - topW) / 2);
    const z0 = Math.floor((baseD - topD) / 2);
    raiseRect(heights, x0, z0, topW, topD, h1 + h2);
    return heights;
  }
  return null;
}
function makeFrame(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const w = r(rng, 8, 16);
    const d = r(rng, 7, 14);
    const t = r(rng, 1, 2);
    const h = r(rng, 2, 6);
    if (w <= 2 * t + 2 || d <= 2 * t + 2) continue;
    const n = h * (w * d - (w - 2 * t) * (d - 2 * t));
    if (!inBand(n)) continue;
    const heights = empty(w, d);
    raiseRect(heights, 0, 0, w, d, h);
    for (let z = t; z < d - t; z++) {
      for (let x = t; x < w - t; x++) heights[z][x] = 0;
    }
    return heights;
  }
  return null;
}
function makeCity(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const cols = r(rng, 2, 4);
    const rows = r(rng, 2, 4);
    const bw = r(rng, 2, 3);
    const bd = r(rng, 2, 3);
    const gap = r(rng, 1, 2);
    const hBase = r(rng, 1, 2);
    const towerH = r(rng, 2, 5);
    const margin = r(rng, 1, 2);
    const innerW = cols * bw + (cols - 1) * gap;
    const innerD = rows * bd + (rows - 1) * gap;
    const baseW = innerW + 2 * margin;
    const baseD = innerD + 2 * margin;
    const n = baseW * baseD * hBase + cols * rows * bw * bd * towerH;
    if (!inBand(n)) continue;
    const heights = empty(baseW, baseD);
    raiseRect(heights, 0, 0, baseW, baseD, hBase);
    for (let rz = 0; rz < rows; rz++) {
      for (let cx = 0; cx < cols; cx++) {
        raiseRect(
          heights,
          margin + cx * (bw + gap),
          margin + rz * (bd + gap),
          bw,
          bd,
          hBase + towerH
        );
      }
    }
    return heights;
  }
  return null;
}
function makeSkyline(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const kinds = r(rng, 2, 3);
    const profile = Array.from({ length: kinds }, () => r(rng, 2, 6));
    const repeats = r(rng, 2, 3);
    const bw = r(rng, 2, 3);
    const bd = r(rng, 2, 5);
    const gap = r(rng, 1, 2);
    const hBase = r(rng, 1, 2);
    const margin = r(rng, 1, 2);
    const buildings = [];
    for (let rep = 0; rep < repeats; rep++) {
      for (let k = 0; k < kinds; k++) buildings.push(profile[k]);
    }
    const innerW = buildings.length * bw + (buildings.length - 1) * gap;
    const baseW = innerW + 2 * margin;
    const baseD = bd + 2 * margin;
    let extra = 0;
    for (const h of buildings) extra += bw * bd * h;
    const n = baseW * baseD * hBase + extra;
    if (!inBand(n)) continue;
    const heights = empty(baseW, baseD);
    raiseRect(heights, 0, 0, baseW, baseD, hBase);
    buildings.forEach((h, i) => {
      raiseRect(heights, margin + i * (bw + gap), margin, bw, bd, hBase + h);
    });
    return heights;
  }
  return null;
}
function raiseRing(heights, x0, z0, w, d, t, height, gapSide = -1, gapW = 2) {
  for (let x = x0; x < x0 + w; x++) {
    for (let tz = 0; tz < t; tz++) {
      const onGapN = gapSide === 0 && x >= x0 + Math.floor((w - gapW) / 2) && x < x0 + Math.floor((w - gapW) / 2) + gapW;
      const onGapS = gapSide === 2 && x >= x0 + Math.floor((w - gapW) / 2) && x < x0 + Math.floor((w - gapW) / 2) + gapW;
      if (!onGapN && heights[z0 + tz]) heights[z0 + tz][x] = Math.max(heights[z0 + tz][x] ?? 0, height);
      if (!onGapS && heights[z0 + d - 1 - tz]) {
        heights[z0 + d - 1 - tz][x] = Math.max(heights[z0 + d - 1 - tz][x] ?? 0, height);
      }
    }
  }
  for (let z = z0; z < z0 + d; z++) {
    for (let tx = 0; tx < t; tx++) {
      const onGapW = gapSide === 3 && z >= z0 + Math.floor((d - gapW) / 2) && z < z0 + Math.floor((d - gapW) / 2) + gapW;
      const onGapE = gapSide === 1 && z >= z0 + Math.floor((d - gapW) / 2) && z < z0 + Math.floor((d - gapW) / 2) + gapW;
      if (!onGapW && heights[z]) heights[z][x0 + tx] = Math.max(heights[z][x0 + tx] ?? 0, height);
      if (!onGapE && heights[z]) {
        heights[z][x0 + w - 1 - tx] = Math.max(heights[z][x0 + w - 1 - tx] ?? 0, height);
      }
    }
  }
}
function makeLabyrinth(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const rings = r(rng, 2, 4);
    const t = 1;
    const gap = r(rng, 1, 2);
    const rise = 1;
    const core = r(rng, 2, 4);
    const size = core + 2 * rings * (t + gap) - 2 * gap;
    if (size < 8 || size > 22) continue;
    const heights = empty(size, size);
    for (let ring = 0; ring < rings; ring++) {
      const inset = ring * (t + gap);
      const w = size - 2 * inset;
      const h = (ring + 1) * rise;
      if (w <= 2 * t + 2) break;
      raiseRing(heights, inset, inset, w, w, t, h, ring % 4, Math.min(2, Math.floor(w / 3)));
    }
    const total = heights.flat().reduce((n, v) => n + v, 0);
    if (!inBand(total)) continue;
    return heights;
  }
  return null;
}
function ringPath(inset, w, t) {
  const cells = [];
  const x0 = inset;
  const z0 = inset;
  for (let x = x0; x < x0 + w; x++) {
    for (let tz = 0; tz < t; tz++) cells.push([x, z0 + tz]);
  }
  for (let z = z0 + t; z < z0 + w; z++) {
    for (let tx = 0; tx < t; tx++) cells.push([x0 + w - 1 - tx, z]);
  }
  for (let x = x0 + w - 1 - t; x >= x0; x--) {
    for (let tz = 0; tz < t; tz++) cells.push([x, z0 + w - 1 - tz]);
  }
  for (let z = z0 + w - 1 - t; z >= z0 + t; z--) {
    for (let tx = 0; tx < t; tx++) cells.push([x0 + tx, z]);
  }
  return cells;
}
function makeSpiral(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const rings = r(rng, 2, 4);
    const t = 1;
    const lane = r(rng, 1, 2);
    const rise = 1;
    const tread = r(rng, 4, 10);
    const core = r(rng, 2, 4);
    const pitch = t + lane;
    const size = core + 2 * rings * pitch - 2 * lane;
    if (size < 8 || size > 20) continue;
    const heights = empty(size, size);
    const path = [];
    for (let ring = 0; ring < rings; ring++) {
      const inset = ring * pitch;
      const w = size - 2 * inset;
      if (w <= 2 * t) break;
      path.push(...ringPath(inset, w, t));
    }
    let total = 0;
    path.forEach(([px, pz], i) => {
      const h = Math.floor(i / tread) * rise + rise;
      heights[pz][px] = Math.max(heights[pz][px], h);
      total += h;
    });
    total = heights.flat().reduce((n, v) => n + v, 0);
    if (!inBand(total)) continue;
    return heights;
  }
  return null;
}
function punch(heights, x0, z0, w, d, floor = 0) {
  for (let z = z0; z < z0 + d; z++) {
    for (let x = x0; x < x0 + w; x++) {
      if (heights[z] && x >= 0 && x < heights[z].length) {
        heights[z][x] = Math.min(heights[z][x], floor);
      }
    }
  }
}
function makeHoles(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const holesX = r(rng, 2, 3);
    const holesZ = r(rng, 2, 3);
    const hw = r(rng, 1, 3);
    const hd = r(rng, 1, 3);
    const rib = r(rng, 1, 2);
    const margin = r(rng, 1, 2);
    const H = r(rng, 2, 5);
    const innerW = holesX * hw + (holesX + 1) * rib;
    const innerD = holesZ * hd + (holesZ + 1) * rib;
    const W = innerW + 2 * margin;
    const D = innerD + 2 * margin;
    const n = W * D * H - holesX * holesZ * hw * hd * H;
    if (!inBand(n)) continue;
    const heights = empty(W, D);
    raiseRect(heights, 0, 0, W, D, H);
    for (let iz = 0; iz < holesZ; iz++) {
      for (let ix = 0; ix < holesX; ix++) {
        punch(
          heights,
          margin + rib + ix * (hw + rib),
          margin + rib + iz * (hd + rib),
          hw,
          hd,
          0
        );
      }
    }
    return heights;
  }
  return null;
}
function makeWells(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const wellsX = r(rng, 2, 3);
    const wellsZ = r(rng, 2, 3);
    const ww = r(rng, 1, 3);
    const wd = r(rng, 1, 3);
    const rib = r(rng, 1, 2);
    const margin = r(rng, 1, 2);
    const H = r(rng, 3, 6);
    const floor = r(rng, 1, Math.max(1, H - 2));
    const innerW = wellsX * ww + (wellsX + 1) * rib;
    const innerD = wellsZ * wd + (wellsZ + 1) * rib;
    const W = innerW + 2 * margin;
    const D = innerD + 2 * margin;
    const n = W * D * H - wellsX * wellsZ * ww * wd * (H - floor);
    if (!inBand(n)) continue;
    const heights = empty(W, D);
    raiseRect(heights, 0, 0, W, D, H);
    for (let iz = 0; iz < wellsZ; iz++) {
      for (let ix = 0; ix < wellsX; ix++) {
        punch(
          heights,
          margin + rib + ix * (ww + rib),
          margin + rib + iz * (wd + rib),
          ww,
          wd,
          floor
        );
      }
    }
    return heights;
  }
  return null;
}
function makeArcade(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const arches = r(rng, 3, 6);
    const pillarW = r(rng, 1, 3);
    const doorW = r(rng, 1, 3);
    const depth = r(rng, 3, 6);
    const H = r(rng, 3, 7);
    const W = arches * doorW + (arches + 1) * pillarW;
    const n = (arches + 1) * pillarW * depth * H;
    if (!inBand(n)) continue;
    const heights = empty(W, depth);
    let x = 0;
    for (let a = 0; a < arches; a++) {
      raiseRect(heights, x, 0, pillarW, depth, H);
      x += pillarW + doorW;
    }
    raiseRect(heights, x, 0, pillarW, depth, H);
    return heights;
  }
  return null;
}
function makeChecker(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const cellsX = r(rng, 3, 6);
    const cellsZ = r(rng, 3, 6);
    const cw = r(rng, 1, 3);
    const cd = r(rng, 1, 3);
    const H = r(rng, 2, 6);
    const phase = r(rng, 0, 1);
    let solids = 0;
    for (let z = 0; z < cellsZ; z++) {
      for (let x = 0; x < cellsX; x++) {
        if ((x + z) % 2 === phase) solids++;
      }
    }
    const n = solids * cw * cd * H;
    if (!inBand(n)) continue;
    const heights = empty(cellsX * cw, cellsZ * cd);
    for (let z = 0; z < cellsZ; z++) {
      for (let x = 0; x < cellsX; x++) {
        if ((x + z) % 2 === phase) {
          raiseRect(heights, x * cw, z * cd, cw, cd, H);
        }
      }
    }
    return heights;
  }
  return null;
}
function makeCutout(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const W = r(rng, 7, 16);
    const D = r(rng, 6, 14);
    const H = r(rng, 2, 6);
    const hw = r(rng, Math.max(2, Math.floor(W / 4)), Math.floor(W / 2));
    const hd = r(rng, Math.max(2, Math.floor(D / 4)), Math.floor(D / 2));
    if (hw >= W - 2 || hd >= D - 2) continue;
    const n = W * D * H - hw * hd * H;
    if (!inBand(n)) continue;
    const heights = empty(W, D);
    raiseRect(heights, 0, 0, W, D, H);
    punch(heights, Math.floor((W - hw) / 2), Math.floor((D - hd) / 2), hw, hd, 0);
    return heights;
  }
  return null;
}
function makeCorner(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const W = r(rng, 7, 14);
    const D = r(rng, 6, 12);
    const H = r(rng, 2, 6);
    const cw = r(rng, Math.max(2, Math.floor(W / 4)), Math.floor(W / 2));
    const cd = r(rng, Math.max(2, Math.floor(D / 4)), Math.floor(D / 2));
    if (cw < 2 || cd < 2 || cw >= W || cd >= D) continue;
    const n = W * D * H - cw * cd * H;
    if (!inBand(n)) continue;
    const heights = empty(W, D);
    raiseRect(heights, 0, 0, W, D, H);
    const corner = r(rng, 0, 3);
    const x0 = corner === 1 || corner === 2 ? W - cw : 0;
    const z0 = corner === 2 || corner === 3 ? D - cd : 0;
    punch(heights, x0, z0, cw, cd, 0);
    return heights;
  }
  return null;
}
function makeTrench(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const trenches = r(rng, 2, 4);
    const tw = r(rng, 1, 2);
    const rib = r(rng, 1, 3);
    const margin = r(rng, 1, 3);
    const D = r(rng, 4, 10);
    const H = r(rng, 2, 5);
    const W = 2 * margin + trenches * tw + (trenches + 1) * rib;
    const n = W * D * H - trenches * tw * D * H;
    if (!inBand(n)) continue;
    const heights = empty(W, D);
    raiseRect(heights, 0, 0, W, D, H);
    for (let i = 0; i < trenches; i++) {
      punch(heights, margin + rib + i * (tw + rib), 0, tw, D, 0);
    }
    return heights;
  }
  return null;
}
function makeSlots(rng) {
  for (let tries = 0; tries < 80; tries++) {
    const notches = r(rng, 2, 5);
    const nw = r(rng, 1, 3);
    const nd = r(rng, 2, 5);
    const rib = r(rng, 1, 3);
    const margin = r(rng, 1, 3);
    const back = r(rng, 2, 5);
    const H = r(rng, 2, 5);
    const W = 2 * margin + notches * nw + (notches - 1) * rib;
    const D = nd + back;
    const n = W * D * H - notches * nw * nd * H;
    if (!inBand(n)) continue;
    const heights = empty(W, D);
    raiseRect(heights, 0, 0, W, D, H);
    for (let i = 0; i < notches; i++) {
      punch(heights, margin + i * (nw + rib), 0, nw, nd, 0);
    }
    return heights;
  }
  return null;
}
var MAKERS = {
  rect: makeRect,
  stairs: makeStairs,
  pyramid: makePyramid,
  ridge: makeRidge,
  blocks: makeBlocks,
  platform: makePlatform,
  frame: makeFrame,
  city: makeCity,
  skyline: makeSkyline,
  labyrinth: makeLabyrinth,
  spiral: makeSpiral,
  holes: makeHoles,
  wells: makeWells,
  arcade: makeArcade,
  checker: makeChecker,
  cutout: makeCutout,
  corner: makeCorner,
  trench: makeTrench,
  slots: makeSlots
};
function makeHeights(rng, pattern) {
  const maker = MAKERS[pattern] || makeRect;
  const heights = maker(rng);
  return heights ? trim(heights) : null;
}
var cubeCount = (cubes) => cubes.heights.flat().reduce((n, v) => n + v, 0);
var cubeVolume = (cubes) => cubeCount(cubes) * cubes.edge ** 3;
function questionsFor([stage, patterns, count, lo = 100, hi = 300], seed, stageDifficulty = 1) {
  bandLo = lo;
  bandHi = hi;
  const rng = mulberry32(seed);
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  let guard = 0;
  while (out.length < count && guard++ < 4e3) {
    const pattern = patterns[out.length % patterns.length];
    const heights = makeHeights(rng, pattern);
    if (!heights) continue;
    const key = JSON.stringify(heights);
    const cubes = { edge: 1, heights };
    const n = cubeCount(cubes);
    if (seen.has(key) || !inBand(n)) continue;
    seen.add(key);
    const edge = cubes.edge;
    const reduction = REDUCTION.has(pattern);
    out.push({
      id: `cubes-${stage}-${out.length + 1}`,
      difficulty: stageDifficulty,
      text: reduction ? `Every cube is ${edge ** 3} cm\xB3, what's left? (big block \u2212 holes)` : `Every cube is ${edge ** 3} cm\xB3, what's the total volume of this?`,
      textZh: reduction ? `\u6BCF\u4E2A\u5C0F\u6B63\u65B9\u4F53\u662F ${edge ** 3} cm\xB3\uFF0C\u8FD8\u5269\u591A\u5C11\uFF1F\uFF08\u5927\u957F\u65B9\u4F53 \u2212 \u6316\u7A7A\uFF09` : `\u6BCF\u4E2A\u5C0F\u6B63\u65B9\u4F53\u662F ${edge ** 3} cm\xB3\uFF0C\u603B\u4F53\u79EF\u662F\u591A\u5C11\uFF1F`,
      answer: String(cubeVolume(cubes)),
      unit: "cm\xB3",
      unitZh: "\u7ACB\u65B9\u5398\u7C73",
      cubes
    });
  }
  return out;
}
var cubesPack = {
  id: "cubes",
  title: "Volume: count the cubes",
  titleZh: "\u4F53\u79EF\uFF1A\u6570\u5C0F\u6B63\u65B9\u4F53",
  questions: STAGES.flatMap((stage, i) => questionsFor(stage, 1009 + i * 7919, i + 1))
};

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/BetsAndWagers/statsPack.js
function mulberry322(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}
function shuffle(rng, list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function r2(rng, lo, hi) {
  return lo + Math.floor(rng() * (hi - lo + 1));
}
var DISTRICTS = [
  { en: "Temple", zh: "\u795E\u6BBF" },
  { en: "Church", zh: "\u6559\u5802" },
  { en: "Monastery", zh: "\u4FEE\u9053\u9662" },
  { en: "Cathedral", zh: "\u5927\u6559\u5802" },
  { en: "Watchtower", zh: "\u77AD\u671B\u5854" },
  { en: "Prison", zh: "\u76D1\u72F1" },
  { en: "Barracks", zh: "\u5175\u8425" },
  { en: "Fortress", zh: "\u8981\u585E" },
  { en: "Manor", zh: "\u5E84\u56ED" },
  { en: "Castle", zh: "\u57CE\u5821" },
  { en: "Palace", zh: "\u5BAB\u6BBF" },
  { en: "Tavern", zh: "\u9152\u9986" },
  { en: "Market", zh: "\u5E02\u573A" },
  { en: "Trading Post", zh: "\u8D38\u6613\u7AD9" },
  { en: "Docks", zh: "\u7801\u5934" },
  { en: "Harbor", zh: "\u6E2F\u53E3" },
  { en: "Town Hall", zh: "\u5E02\u653F\u5385" },
  { en: "Smithy", zh: "\u94C1\u5320\u94FA" },
  { en: "Laboratory", zh: "\u5B9E\u9A8C\u5BA4" },
  { en: "School of Magic", zh: "\u9B54\u6CD5\u5B66\u9662" },
  { en: "Keep", zh: "\u5821\u5792" },
  { en: "Dragon Gate", zh: "\u9F99\u95E8" },
  { en: "Haunted Quarter", zh: "\u9B3C\u8857" },
  { en: "Library", zh: "\u56FE\u4E66\u9986" },
  { en: "Map Room", zh: "\u5730\u56FE\u5BA4" },
  { en: "Imperial Treasury", zh: "\u7687\u5BB6\u5B9D\u5E93" },
  { en: "Statue", zh: "\u96D5\u50CF" }
];
var CATEGORIES = [
  { id: "meat", en: "Meat", zh: "\u8089\u7C7B" },
  { id: "veg", en: "Vegetable", zh: "\u852C\u83DC" },
  { id: "spice", en: "Spice", zh: "\u9999\u6599" },
  { id: "clothing", en: "Clothing", zh: "\u670D\u88C5" },
  { id: "fruit", en: "Fruit", zh: "\u6C34\u679C" },
  { id: "grain", en: "Grain", zh: "\u7CAE\u98DF" }
];
var ITEMS = [
  { en: "Lamb", zh: "\u7F8A\u8089", category: "meat", price: [8, 18] },
  { en: "Beef", zh: "\u725B\u8089", category: "meat", price: [10, 22] },
  { en: "Chicken", zh: "\u9E21\u8089", category: "meat", price: [4, 12] },
  { en: "Fish", zh: "\u9C7C", category: "meat", price: [5, 14] },
  { en: "Carrot", zh: "\u80E1\u841D\u535C", category: "veg", price: [1, 4] },
  { en: "Onion", zh: "\u6D0B\u8471", category: "veg", price: [1, 5] },
  { en: "Cabbage", zh: "\u5377\u5FC3\u83DC", category: "veg", price: [2, 6] },
  { en: "Tomato", zh: "\u756A\u8304", category: "veg", price: [2, 7] },
  { en: "Cinnamon", zh: "\u8089\u6842", category: "spice", price: [6, 16] },
  { en: "Pepper", zh: "\u80E1\u6912", category: "spice", price: [7, 18] },
  { en: "Saffron", zh: "\u85CF\u7EA2\u82B1", category: "spice", price: [15, 35] },
  { en: "Cumin", zh: "\u5B5C\u7136", category: "spice", price: [5, 14] },
  { en: "Silk robe", zh: "\u4E1D\u7EF8\u957F\u888D", category: "clothing", price: [18, 36] },
  { en: "Wool coat", zh: "\u7F8A\u6BDB\u5927\u8863", category: "clothing", price: [14, 28] },
  { en: "Linen shirt", zh: "\u4E9A\u9EBB\u886C\u886B", category: "clothing", price: [6, 15] },
  { en: "Leather boots", zh: "\u76AE\u9774", category: "clothing", price: [10, 22] },
  { en: "Dates", zh: "\u6930\u67A3", category: "fruit", price: [2, 8] },
  { en: "Pomegranate", zh: "\u77F3\u69B4", category: "fruit", price: [3, 9] },
  { en: "Fig", zh: "\u65E0\u82B1\u679C", category: "fruit", price: [3, 10] },
  { en: "Wheat", zh: "\u5C0F\u9EA6", category: "grain", price: [2, 7] },
  { en: "Rice", zh: "\u5927\u7C73", category: "grain", price: [3, 9] },
  { en: "Barley", zh: "\u5927\u9EA6", category: "grain", price: [2, 6] }
];
var COLUMNS = [
  { key: "name", en: "Name", zh: "\u540D\u79F0" },
  { key: "price", en: "Price", zh: "\u5355\u4EF7" },
  { key: "category", en: "Category", zh: "\u7C7B\u522B" },
  { key: "count", en: "Sales", zh: "\u9500\u91CF" },
  { key: "district", en: "District", zh: "\u533A\u57DF" }
];
function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id);
}
function earningsOf(rows, pred) {
  return rows.reduce((sum, row) => pred(row) ? sum + row.price * row.count : sum, 0);
}
function salesOf(rows, pred) {
  return rows.reduce((sum, row) => pred(row) ? sum + row.count : sum, 0);
}
function salesCount(rng) {
  const roll2 = rng();
  if (roll2 < 0.55) return 1;
  if (roll2 < 0.9) return 2;
  return 3;
}
var ROWS_PER_TABLE = 8;
var KINDS_EASY = ["itemEarnings", "categorySales", "categoryEarnings", "districtEarnings"];
var KINDS_PCT = ["categorySalesPct", "categoryEarningsPct"];
var LEVELS = [
  { id: "easy", count: 6, tables: 1, difficulty: 1, kinds: KINDS_EASY },
  { id: "medium", count: 6, tables: 2, difficulty: 2, kinds: [...KINDS_EASY, "categorySalesPct"] },
  { id: "medium-plus", count: 6, tables: 3, difficulty: 3, kinds: [...KINDS_EASY, ...KINDS_PCT] },
  { id: "hard", count: 6, tables: 4, difficulty: 4, kinds: [...KINDS_EASY, ...KINDS_PCT] }
].map((level) => ({
  ...level,
  rows: level.tables * ROWS_PER_TABLE,
  rowsPerPage: ROWS_PER_TABLE
}));
function buildTable(rng, rowCount = 12) {
  const itemCount = r2(rng, 3, 5);
  const items = shuffle(rng, ITEMS).slice(0, itemCount);
  const districts = shuffle(rng, DISTRICTS);
  const rows = [];
  for (let i = 0; i < rowCount; i++) {
    const item = items[i % items.length];
    const cat = categoryOf(item.category);
    const [lo, hi] = item.price;
    rows.push({
      name: item.en,
      nameZh: item.zh,
      price: r2(rng, lo, hi),
      category: cat.en,
      categoryZh: cat.zh,
      categoryId: cat.id,
      count: salesCount(rng),
      district: districts[i % districts.length].en,
      districtZh: districts[i % districts.length].zh
    });
  }
  return shuffle(rng, rows);
}
function lineNote(parts) {
  return parts.join(" + ");
}
function withTable(base, rows, rowsPerPage, extra = {}) {
  return {
    ...base,
    difficulty: base.difficulty,
    table: { columns: COLUMNS, rows, rowsPerPage, ...extra }
  };
}
function percentOf(part, total) {
  if (!total || part <= 0 || part >= total) return null;
  return Math.round(100 * part / total);
}
function makeQuestion(rng, index, level) {
  const rows = buildTable(rng, level.rows);
  const rowsPerPage = level.rowsPerPage;
  const kinds = level.kinds || KINDS_EASY;
  const kind = kinds[index % kinds.length];
  const diff = level.difficulty + (kind.includes("Pct") ? 0.5 : 0);
  if (kind === "itemEarnings") {
    const names = [...new Set(rows.map((row) => row.name))];
    const name = pick(rng, names);
    const matched2 = rows.filter((row) => row.name === name);
    const answer3 = earningsOf(matched2, () => true);
    if (answer3 < 1 || answer3 > 99999) return null;
    const nameZh = matched2[0].nameZh;
    const parts2 = matched2.map((row) => `${row.price}\xD7${row.count}`);
    const partsZh = matched2.map((row) => `${row.price}\xD7${row.count}`);
    return withTable(
      {
        id: `stats-${level.id}-${index + 1}`,
        difficulty: diff,
        text: `From this ledger, what are the total earnings from ${name}?`,
        textZh: `\u6839\u636E\u8FD9\u5F20\u8D26\u672C\uFF0C${nameZh} \u7684\u603B\u6536\u5165\u662F\u591A\u5C11\uFF1F`,
        answer: String(answer3),
        unit: "coins",
        unitZh: "\u91D1\u5E01",
        note: `**${name} earnings**

${lineNote(parts2)} = **${answer3}**`,
        noteZh: `**${nameZh} \u6536\u5165**

${lineNote(partsZh)} = **${answer3}**`
      },
      rows,
      rowsPerPage
    );
  }
  if (kind === "categorySales") {
    const cats = [...new Set(rows.map((row) => row.categoryId))];
    const catId = pick(rng, cats);
    const cat = categoryOf(catId);
    const matched2 = rows.filter((row) => row.categoryId === catId);
    const answer3 = salesOf(matched2, () => true);
    if (answer3 < 1 || answer3 > 99999) return null;
    const parts2 = matched2.map((row) => String(row.count));
    return withTable(
      {
        id: `stats-${level.id}-${index + 1}`,
        difficulty: diff,
        text: `From this ledger, what is the total sales count for the ${cat.en} category?`,
        textZh: `\u6839\u636E\u8FD9\u5F20\u8D26\u672C\uFF0C${cat.zh} \u7C7B\u522B\u7684\u603B\u9500\u91CF\u662F\u591A\u5C11\uFF1F`,
        answer: String(answer3),
        unit: "sales",
        unitZh: "\u4EF6",
        note: `**${cat.en} sales**

${lineNote(parts2)} = **${answer3}**`,
        noteZh: `**${cat.zh} \u9500\u91CF**

${lineNote(parts2)} = **${answer3}**`
      },
      rows,
      rowsPerPage
    );
  }
  if (kind === "categoryEarnings") {
    const cats = [...new Set(rows.map((row) => row.categoryId))];
    const catId = pick(rng, cats);
    const cat = categoryOf(catId);
    const matched2 = rows.filter((row) => row.categoryId === catId);
    const answer3 = earningsOf(matched2, () => true);
    if (answer3 < 1 || answer3 > 99999) return null;
    const parts2 = matched2.map((row) => `${row.price}\xD7${row.count}`);
    return withTable(
      {
        id: `stats-${level.id}-${index + 1}`,
        difficulty: diff,
        text: `From this ledger, what are the total earnings from the ${cat.en} category?`,
        textZh: `\u6839\u636E\u8FD9\u5F20\u8D26\u672C\uFF0C${cat.zh} \u7C7B\u522B\u7684\u603B\u6536\u5165\u662F\u591A\u5C11\uFF1F`,
        answer: String(answer3),
        unit: "coins",
        unitZh: "\u91D1\u5E01",
        note: `**${cat.en} earnings**

${lineNote(parts2)} = **${answer3}**`,
        noteZh: `**${cat.zh} \u6536\u5165**

${lineNote(parts2)} = **${answer3}**`
      },
      rows,
      rowsPerPage
    );
  }
  if (kind === "categorySalesPct") {
    const total = salesOf(rows, () => true);
    const cats = shuffle(rng, [...new Set(rows.map((row) => row.categoryId))]);
    for (const catId of cats) {
      const cat = categoryOf(catId);
      const matched2 = rows.filter((row) => row.categoryId === catId);
      const part = salesOf(matched2, () => true);
      const answer3 = percentOf(part, total);
      if (answer3 == null) continue;
      const parts2 = matched2.map((row) => String(row.count));
      return withTable(
        {
          id: `stats-${level.id}-${index + 1}`,
          difficulty: diff,
          text: `From this ledger, what percentage of total sales is the ${cat.en} category?`,
          textZh: `\u6839\u636E\u8FD9\u5F20\u8D26\u672C\uFF0C${cat.zh} \u7C7B\u522B\u5360\u603B\u9500\u91CF\u7684\u767E\u5206\u4E4B\u51E0\uFF1F`,
          answer: String(answer3),
          unit: "%",
          unitZh: "%",
          note: `**${cat.en} share of sales**

(${lineNote(parts2)}) \xF7 ${total} \u2248 **${answer3}%**`,
          noteZh: `**${cat.zh} \u9500\u91CF\u5360\u6BD4**

(${lineNote(parts2)}) \xF7 ${total} \u2248 **${answer3}%**`
        },
        rows,
        rowsPerPage,
        { timeScale: 2, sumKind: "sales" }
      );
    }
    return null;
  }
  if (kind === "categoryEarningsPct") {
    const total = earningsOf(rows, () => true);
    const cats = shuffle(rng, [...new Set(rows.map((row) => row.categoryId))]);
    for (const catId of cats) {
      const cat = categoryOf(catId);
      const matched2 = rows.filter((row) => row.categoryId === catId);
      const part = earningsOf(matched2, () => true);
      const answer3 = percentOf(part, total);
      if (answer3 == null) continue;
      const parts2 = matched2.map((row) => `${row.price}\xD7${row.count}`);
      return withTable(
        {
          id: `stats-${level.id}-${index + 1}`,
          difficulty: diff,
          text: `From this ledger, what percentage of total earnings is the ${cat.en} category?`,
          textZh: `\u6839\u636E\u8FD9\u5F20\u8D26\u672C\uFF0C${cat.zh} \u7C7B\u522B\u5360\u603B\u6536\u5165\u7684\u767E\u5206\u4E4B\u51E0\uFF1F`,
          answer: String(answer3),
          unit: "%",
          unitZh: "%",
          note: `**${cat.en} share of earnings**

(${lineNote(parts2)}) \xF7 ${total} \u2248 **${answer3}%**`,
          noteZh: `**${cat.zh} \u6536\u5165\u5360\u6BD4**

(${lineNote(parts2)}) \xF7 ${total} \u2248 **${answer3}%**`
        },
        rows,
        rowsPerPage,
        { timeScale: 2, sumKind: "earnings" }
      );
    }
    return null;
  }
  const districts = [...new Set(rows.map((row) => row.district))];
  const district = pick(rng, districts);
  const matched = rows.filter((row) => row.district === district);
  const answer2 = earningsOf(matched, () => true);
  if (answer2 < 1 || answer2 > 99999) return null;
  const districtZh = matched[0].districtZh;
  const parts = matched.map((row) => `${row.price}\xD7${row.count}`);
  return withTable(
    {
      id: `stats-${level.id}-${index + 1}`,
      difficulty: diff,
      text: `From this ledger, what are the total earnings from the ${district} district?`,
      textZh: `\u6839\u636E\u8FD9\u5F20\u8D26\u672C\uFF0C${districtZh} \u533A\u57DF\u7684\u603B\u6536\u5165\u662F\u591A\u5C11\uFF1F`,
      answer: String(answer2),
      unit: "coins",
      unitZh: "\u91D1\u5E01",
      note: `**${district} earnings**

${lineNote(parts)} = **${answer2}**`,
      noteZh: `**${districtZh} \u6536\u5165**

${lineNote(parts)} = **${answer2}**`
    },
    rows,
    rowsPerPage
  );
}
function buildQuestions2(seed = 4242) {
  const out = [];
  LEVELS.forEach((level, levelIndex) => {
    const rng = mulberry322(seed + levelIndex * 7919);
    let guard = 0;
    const start = out.length;
    while (out.length - start < level.count && guard++ < 400) {
      const q = makeQuestion(rng, out.length, level);
      if (!q) continue;
      out.push(q);
    }
  });
  return out;
}
var statsPack = {
  id: "stats",
  title: "City ledger",
  titleZh: "\u57CE\u5E02\u8D26\u672C",
  questions: buildQuestions2()
};

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/BetsAndWagers/logic.js
var MAX_GUESS_DIGITS = 5;
var MAX_GUESS = 10 ** MAX_GUESS_DIGITS - 1;
function unitRandom() {
  const web = typeof globalThis !== "undefined" ? globalThis.crypto : void 0;
  if (web && typeof web.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    web.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  return Math.random();
}
function shuffleList(items, rng = unitRandom) {
  const list = items.slice();
  const roll2 = typeof rng === "function" ? rng : unitRandom;
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(roll2() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/party/core/partyCore.js
function makeRng(seed) {
  if (seed == null || seed === "") return unitRandom;
  let a = Number(seed) >>> 0 || 1;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var shuffle2 = (list, rng) => shuffleList(list, rng);
function duration(ctx, seconds) {
  return Math.round(seconds * 1e3 * (ctx.speed || 1));
}
function cue(state, id, vars = {}) {
  state.cueSeq = (state.cueSeq || 0) + 1;
  state.cues = [...(state.cues || []).slice(-6), { seq: state.cueSeq, id, vars }];
}
function log(state, entry) {
  state.log = [...state.log || [], entry].slice(-40);
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/party/core/mathQuestions.js
var POOLS = ["basic", "chain", "fractions", "linear", "linear2", "systems", "degrees", "inequalities"];
var gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
function frac(n, d) {
  const g = gcd(n, d);
  return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
}
function parseNumberAnswer(s) {
  const t = String(s == null ? "" : s).replace(/\s+/g, "").replace(/−/g, "-");
  if (!t || t === "-" || t === "." || t === "-." || t.endsWith("/")) return null;
  if (/^-?\d+\/\d+$/.test(t)) {
    const [n, d] = t.split("/").map(Number);
    if (!d) return null;
    return n / d;
  }
  if (/^-?\d+(\.\d+)?$/.test(t) || /^-?\.\d+$/.test(t)) return Number(t);
  return null;
}
function fmtRational(p, d, preferDecimal) {
  const g = gcd(Math.abs(p), d);
  const n = p / g;
  const den = d / g;
  if (den === 1) return String(n);
  if (preferDecimal && (den === 2 || den === 4 || den === 5 || den === 8)) {
    const v = n / den;
    return String(v);
  }
  return frac(n, den);
}
function normalizePools(pools) {
  const list = Array.isArray(pools) ? pools : [pools];
  const ok = POOLS.filter((k) => list.includes(k));
  return ok.length ? ok : ["basic"];
}
function evalChain(nums, ops) {
  const terms = [nums[0]];
  const signs2 = [1];
  ops.forEach((op, i) => {
    if (op === "\xD7") terms[terms.length - 1] *= nums[i + 1];
    else {
      terms.push(nums[i + 1]);
      signs2.push(op === "+" ? 1 : -1);
    }
  });
  return terms.reduce((sum, t, i) => sum + signs2[i] * t, 0);
}
function eq(a, b, c) {
  if (a < 0) return eq(-a, -b, -c);
  const term = (n, v) => `${Math.abs(n) === 1 ? "" : Math.abs(n)}${v}`;
  return `${term(a, "x")} ${b < 0 ? "\u2212" : "+"} ${term(b, "y")} = ${c < 0 ? `\u2212${-c}` : c}`;
}
var FLIP = { "<": ">", ">": "<", "\u2264": "\u2265", "\u2265": "\u2264" };
var OPS = ["<", ">", "\u2264", "\u2265"];
function dash(n) {
  return n < 0 ? `\u2212${-n}` : String(n);
}
function coefX(k) {
  if (k === 1) return "x";
  if (k === -1) return "\u2212x";
  return `${dash(k)}x`;
}
function linearExpr(a, b) {
  let out = a === 0 ? "" : coefX(a);
  if (a === 0) return dash(b);
  if (b > 0) out += ` + ${b}`;
  else if (b < 0) out += ` \u2212 ${-b}`;
  return out;
}
function pickOp(r3) {
  return OPS[r3(0, 3)];
}
function oneSided(op, bound) {
  return `${op}${bound}`;
}
function normalizeIneqAnswer(s) {
  let t = String(s == null ? "" : s).replace(/\s+/g, "").replace(/−/g, "-").replace(/<=/g, "\u2264").replace(/>=/g, "\u2265").replace(/无解/g, "\u2205").replace(/none/gi, "\u2205").replace(/empty/gi, "\u2205");
  if (/^x[<>≤≥]/.test(t)) t = t.slice(1);
  if (t === "\u2205") return "\u2205";
  const compound = /^(-?\d+)([<>≤≥])x([<>≤≥])(-?\d+)$/.exec(t);
  if (compound) {
    const [, a, opL, opR, b] = compound;
    if (opL === ">" || opL === "\u2265") return `${b}${FLIP[opR]}x${FLIP[opL]}${a}`;
    return `${a}${opL}x${opR}${b}`;
  }
  const leftBound = /^(-?\d+)([<>≤≥])x$/.exec(t);
  if (leftBound) return `${FLIP[leftBound[2]]}${leftBound[1]}`;
  return t;
}
var GEN = {
  basic(r3) {
    const kind = r3(0, 2);
    if (kind === 0) {
      const a2 = r3(12, 89);
      const b2 = r3(11, Math.max(11, 99 - a2));
      return { lines: [`${a2} + ${b2} = ?`], a: String(a2 + b2) };
    }
    if (kind === 1) {
      const a2 = r3(20, 99);
      const b2 = r3(5, a2);
      return { lines: [`${a2} \u2212 ${b2} = ?`], a: String(a2 - b2) };
    }
    const a = r3(2, 12);
    const b = r3(2, 12);
    return { lines: [`${a} \xD7 ${b} = ?`], a: String(a * b) };
  },
  // 3–5 numbers mixing + − × (at least one × and one + or −, so the order
  // matters); half get brackets, always placed where they change the answer.
  // Answers may be negative and stay within ±150.
  chain(r3) {
    for (let tries = 0; tries < 200; tries++) {
      const n = r3(3, 5);
      const nums = Array.from({ length: n }, () => r3(1, 12));
      const ops = Array.from({ length: n - 1 }, () => ["+", "\u2212", "\xD7"][r3(0, 2)]);
      const times2 = ops.filter((o) => o === "\xD7").length;
      if (!times2 || times2 > 2 || times2 === ops.length) continue;
      let group = null;
      let value = evalChain(nums, ops);
      if (r3(0, 1) === 0) {
        const i = r3(0, n - 2);
        const j = r3(i + 1, Math.min(n - 1, i + 2));
        if (i === 0 && j === n - 1) continue;
        const inner = evalChain(nums.slice(i, j + 1), ops.slice(i, j));
        const withGroup = evalChain([...nums.slice(0, i), inner, ...nums.slice(j + 1)], [...ops.slice(0, i), ...ops.slice(j)]);
        if (withGroup === value) continue;
        group = [i, j];
        value = withGroup;
      }
      if (Math.abs(value) > 150) continue;
      const text = nums.map((v, k) => `${group && k === group[0] ? "(" : ""}${v}${group && k === group[1] ? ")" : ""}${k < ops.length ? ` ${ops[k]} ` : ""}`).join("");
      return { lines: [`${text} = ?`], a: String(value) };
    }
    return GEN.basic(r3);
  },
  fractions(r3) {
    if (r3(0, 1) === 0) {
      const d2 = r3(3, 9);
      const n = r3(1, d2 - 1);
      const k = r3(2, 6);
      return { lines: [`${n * k}/${d2 * k} = ?`], hint: "simplify", a: frac(n, d2) };
    }
    for (let tries = 0; tries < 50; tries++) {
      const k = r3(2, 6);
      let a2;
      let b2;
      let c2;
      let d2;
      if (r3(0, 1) === 0) {
        const m = r3(1, 3);
        const n = r3(1, 3);
        a2 = k * m;
        d2 = k * n;
        b2 = r3(Math.max(a2 + 1, 3), 12);
        c2 = r3(1, Math.max(d2 - 1, 1));
      } else {
        const m = r3(1, 3);
        const n = r3(1, 3);
        c2 = k * m;
        b2 = k * n;
        a2 = r3(1, Math.max(b2 - 1, 1));
        d2 = r3(Math.max(c2 + 1, 3), 12);
      }
      if (a2 > 12 || b2 > 12 || c2 > 12 || d2 > 12) continue;
      if (gcd(a2, d2) === 1 && gcd(c2, b2) === 1) continue;
      return { lines: [`${a2}/${b2} \xD7 ${c2}/${d2} = ?`], hint: "simplest", a: frac(a2 * c2, b2 * d2) };
    }
    const b = r3(2, 9);
    const d = r3(2, 9);
    const a = r3(1, b - 1);
    const c = r3(1, d - 1);
    return { lines: [`${a}/${b} \xD7 ${c}/${d} = ?`], hint: "simplest", a: frac(a * c, b * d) };
  },
  linear(r3) {
    const x = r3(1, 12);
    const k = r3(2, 9);
    if (r3(0, 1) === 0) {
      const b2 = r3(1, 20);
      return { lines: [`${k}x + ${b2} = ${k * x + b2}`, "x = ?"], a: String(x) };
    }
    const b = r3(1, k * x);
    return { lines: [`${k}x \u2212 ${b} = ${k * x - b}`, "x = ?"], a: String(x) };
  },
  // Solve for x p2: same shape as linear, but x (and often the coefficient)
  // may be negative; answers may be simple decimals (0.5, 1.25) or fractions.
  linear2(r3) {
    const mode = r3(0, 9);
    if (mode <= 3) {
      const x = r3(1, 12) * (r3(0, 1) === 0 ? 1 : -1);
      const k2 = r3(2, 9) * (r3(0, 2) === 0 ? -1 : 1);
      const b2 = r3(0, 20) * (r3(0, 1) === 0 ? 1 : -1);
      if (b2 === 0) return { lines: [`${coefX(k2)} = ${dash(k2 * x)}`, "x = ?"], a: String(x) };
      return { lines: [`${linearExpr(k2, b2)} = ${dash(k2 * x + b2)}`, "x = ?"], a: String(x) };
    }
    const dens = mode <= 6 ? [2, 2, 4] : [3, 5, 4];
    const d = dens[r3(0, dens.length - 1)];
    let p = r3(1, d === 2 ? 9 : d === 4 ? 11 : 8);
    if (d > 1 && p % d === 0) p += 1;
    if (r3(0, 1) === 0) p = -p;
    const g0 = gcd(Math.abs(p), d);
    const pn = p / g0;
    const pd = d / g0;
    const preferDecimal = pd === 2 || pd === 4 || pd === 5;
    const a = fmtRational(pn, pd, preferDecimal && r3(0, 1) === 0);
    const m = r3(1, 4);
    const k = pd * m * (r3(0, 2) === 0 ? -1 : 1);
    const b = r3(0, 12) * (r3(0, 1) === 0 ? 1 : -1);
    const rhs = k * pn / pd + b;
    if (b === 0) {
      return {
        lines: [`${coefX(k)} = ${dash(rhs)}`, "x = ?"],
        hint: preferDecimal ? null : "simplest",
        a
      };
    }
    return {
      lines: [`${linearExpr(k, b)} = ${dash(rhs)}`, "x = ?"],
      hint: preferDecimal ? null : "simplest",
      a
    };
  },
  // Two equations that fall apart by adding or subtracting them, at most
  // after multiplying one of them by 2 or 3 (e.g. 3x + 2y = 16, x + y = 6).
  systems(r3) {
    const x = r3(1, 9);
    const y = r3(1, 9);
    const ask2 = r3(0, 1) === 0 ? "x" : "y";
    const p = r3(1, 3);
    const q = r3(1, 3) * (r3(0, 1) === 0 ? 1 : -1);
    const k = r3(1, 3);
    let s;
    do
      s = r3(1, 4) * (r3(0, 1) === 0 ? 1 : -1);
    while (s === k * q);
    const [ax1, by1, ax2, by2] = r3(0, 1) === 0 ? [k * p, s, p, q] : [s, k * p, q, p];
    return { lines: [eq(ax1, by1, ax1 * x + by1 * y), eq(ax2, by2, ax2 * x + by2 * y), `${ask2} = ?`], a: String(ask2 === "x" ? x : y) };
  },
  // Grade-7 chapter 6 angle measure, core quick problems only: complement,
  // supplement, bisector, sum / difference, equal slices of 360°, clock at
  // a whole hour. Every answer is a short, round whole number.
  degrees(r3) {
    const kind = r3(0, 6);
    if (kind === 0) {
      const a = r3(1, 8) * 10;
      return { lines: [`\u2220A = ${a}\xB0`, "90\xB0 \u2212 \u2220A = ?\xB0"], a: String(90 - a) };
    }
    if (kind === 1) {
      const a = r3(1, 17) * 10;
      return { lines: [`\u2220A = ${a}\xB0`, "180\xB0 \u2212 \u2220A = ?\xB0"], a: String(180 - a) };
    }
    if (kind === 2) {
      const half = r3(1, 8) * 10;
      const deg = half * 2;
      return {
        lines: [`\u2220AOB = ${deg}\xB0`, { en: "OC bisects \u2220AOB", zh: "OC \u5E73\u5206 \u2220AOB" }, "\u2220AOC = ?\xB0"],
        figure: { kind: "bisect", deg },
        a: String(half)
      };
    }
    if (kind === 3) {
      const aoc = r3(2, 6) * 10;
      const aob = aoc + r3(1, 6) * 10;
      return r3(0, 1) === 0 ? { lines: [`${aob}\xB0 \u2212 ${aoc}\xB0 = ?\xB0`], a: String(aob - aoc) } : { lines: [`${aob}\xB0 + ${aoc}\xB0 = ?\xB0`], a: String(aob + aoc) };
    }
    if (kind === 4) {
      const n = [3, 4, 6, 9, 12, 18, 36][r3(0, 6)];
      return { lines: [`360\xB0 \xF7 ${n} = ?\xB0`], a: String(360 / n) };
    }
    if (kind === 5) {
      const h = r3(1, 6);
      return { lines: [`${h}:00 \u2192 ?\xB0`], a: String(h * 30) };
    }
    return r3(0, 1) === 0 ? { lines: ["360\xB0 \xF7 12 = ?\xB0"], a: "30" } : { lines: ["360\xB0 \xF7 60 = ?\xB0"], a: "6" };
  },
  // Grade-8 ch. 11, core quick problems: one- or two-step linear inequalities
  // (negative ×/÷ flips the sign) and simple systems. Bounds stay small
  // whole numbers. Answer forms: ">3", "≤−2", "1<x≤4", "∅".
  inequalities(r3) {
    const kind = r3(0, 9);
    const op = pickOp(r3);
    const bound = r3(1, 6) * (r3(0, 1) === 0 ? 1 : -1);
    const k = r3(2, 5);
    if (kind <= 2) {
      return { lines: [`${coefX(-k)} ${FLIP[op]} ${dash(-k * bound)}`, "x ?"], hint: "ineq", a: oneSided(op, bound) };
    }
    if (kind <= 4) {
      return { lines: [`${coefX(k)} ${op} ${dash(k * bound)}`, "x ?"], hint: "ineq", a: oneSided(op, bound) };
    }
    if (kind <= 7) {
      const neg = r3(0, 1) === 0;
      const p = r3(1, 9) * (r3(0, 1) === 0 ? 1 : -1);
      const a = neg ? -k : k;
      const shown = neg ? FLIP[op] : op;
      return { lines: [`${linearExpr(a, p)} ${shown} ${dash(a * bound + p)}`, "x ?"], hint: "ineq", a: oneSided(op, bound) };
    }
    const half = (dir, at, closed, plain) => {
      const rel = dir === "right" ? closed ? "\u2265" : ">" : closed ? "\u2264" : "<";
      if (plain) return `x ${rel} ${dash(at)}`;
      const p = r3(1, 3);
      return `x + ${p} ${rel} ${dash(at + p)}`;
    };
    const lo = r3(-3, 2);
    const hi = lo + r3(2, 4);
    const plainFirst = r3(0, 1) === 0;
    if (kind === 8 || r3(0, 2) > 0) {
      const loClosed = r3(0, 1) === 1;
      const hiClosed = r3(0, 1) === 1;
      return {
        lines: [`{ ${half("right", lo, loClosed, plainFirst)}`, `{ ${half("left", hi, hiClosed, !plainFirst)}`, "?"],
        hint: "ineq",
        a: `${lo}${loClosed ? "\u2264" : "<"}x${hiClosed ? "\u2264" : "<"}${hi}`
      };
    }
    return { lines: [`{ ${half("right", hi, true, plainFirst)}`, `{ ${half("left", lo, false, !plainFirst)}`, "?"], hint: "ineq", a: "\u2205" };
  }
};
function makeQuestion2(pools, rng) {
  const r3 = (lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
  const list = normalizePools(pools);
  const pool = list[Math.floor(rng() * list.length)];
  return { pool, hint: null, ...GEN[pool](r3) };
}
function checkAnswer(question, input) {
  if (!question) return false;
  if (question.pool === "inequalities") {
    return normalizeIneqAnswer(input) === normalizeIneqAnswer(question.a);
  }
  if (question.pool === "linear2") {
    const got = parseNumberAnswer(input);
    const want = parseNumberAnswer(question.a);
    return got != null && want != null && Math.abs(got - want) < 1e-9;
  }
  const typed = String(input == null ? "" : input).replace(/\s+/g, "").replace(/−/g, "-");
  return /^-?\d+(\/\d+)?$/.test(typed) && typed === question.a;
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/party/games/sultan/data.js
function commandTierCounts(n) {
  const packs = Math.max(1, Math.ceil(Math.max(2, n | 0) / 8));
  return { brown: 4 * packs, green: 3 * packs, blue: 2 * packs, gold: 1 * packs };
}
var C = (n, frame, combat, charisma, art, en, zh, es, ab, gender = "m") => ({
  n,
  frame,
  combat,
  charisma,
  art: `sultan/char-${art}.webp`,
  en,
  zh,
  es,
  ab,
  gender
});
var CHARS = {
  citizenA: C(0, "brown", 2, 0, "00-citizen-a", "Citizen", "\u6C11", "Ciudadana", { en: "Gain 1 coin.", zh: "\u83B7\u5F97 1 \u91D1\u5E01\u3002", es: "Gana 1 moneda." }, "f"),
  citizenB: C(0, "brown", 0, 1, "00-citizen-b", "Citizen", "\u6C11", "Ciudadana", { en: "Gain 1 coin.", zh: "\u83B7\u5F97 1 \u91D1\u5E01\u3002", es: "Gana 1 moneda." }, "f"),
  citizenC: C(0, "brown", 0, 1, "00-citizen-c", "Citizen", "\u6C11", "Ciudadano", { en: "Gain 1 coin.", zh: "\u83B7\u5F97 1 \u91D1\u5E01\u3002", es: "Gana 1 moneda." }, "m"),
  citizenD: C(0, "brown", 0, 1, "00-citizen-d", "Citizen", "\u6C11", "Ciudadana", { en: "Gain 1 coin.", zh: "\u83B7\u5F97 1 \u91D1\u5E01\u3002", es: "Gana 1 moneda." }, "f"),
  banditA: C(1, "brown", 3, 1, "01-bandit-a", "Bandit", "\u532A", "Bandido", { en: "Name a number: those characters skip their turn.", zh: "\u53EB\u51FA\u4E00\u4E2A\u53F7\u7801\uFF1A\u8FD9\u4E9B\u89D2\u8272\u8DF3\u8FC7\u56DE\u5408\u3002", es: "Di un n\xFAmero: esos personajes se saltan su turno." }, "m"),
  banditB: C(1, "brown", 4, 0, "01-bandit-b", "Bandit", "\u532A", "Bandido", { en: "Name a number to silence. With both Bandits, take 1 coin from each character that skips.", zh: "\u53EB\u51FA\u4E00\u4E2A\u53F7\u7801\u9759\u97F3\u3002\u540C\u65F6\u63A7\u5236\u4E24\u4E2A\u532A\u65F6\uFF0C\u6BCF\u4E2A\u8DF3\u8FC7\u56DE\u5408\u7684\u89D2\u8272\u7ED9\u4F60 1 \u91D1\u5E01\u3002", es: "Di un n\xFAmero para silenciar. Con los dos bandidos, qu\xEDtale 1 moneda a cada personaje que se salte el turno." }, "m"),
  fighter: C(2, "blue", 5, 1, "02-fighter", "Fighter", "\u6597", "Luchadora", { en: "Name a character a player still hides; if right, take 1 of their districts.", zh: "\u6307\u5B9A\u4ECD\u6709\u9690\u85CF\u89D2\u8272\u7684\u73A9\u5BB6\u5E76\u5BA3\u8A00\u89D2\u8272\uFF1B\u731C\u4E2D\u5219\u593A\u53D6\u5176\u4E00\u4E2A\u533A\u57DF\u3002", es: "Nombra un personaje que otro jugador a\xFAn oculta; si aciertas, toma uno de sus distritos." }, "f"),
  thief: C(3, "brown", 2, 3, "03-thief", "Thief", "\u76D7", "Ladr\xF3n", { en: "Name a number: on its turn, take all the coins its owner has.", zh: "\u53EB\u51FA\u4E00\u4E2A\u53F7\u7801\uFF1A\u8F6E\u5230\u5B83\u65F6\u62FF\u8D70\u5176\u6240\u6709\u91D1\u5E01\u3002", es: "Di un n\xFAmero: en su turno, toma todas las monedas de su due\xF1o." }, "m"),
  king: C(4, "gold", 4, 5, "04-king", "King", "\u738B", "Rey", { en: "Take the crown \u2014 you break ties and act first in crown order. +1 coin per Noble district. With Extravagance, hand out double Charisma.", zh: "\u593A\u53D6\u738B\u51A0\u2014\u2014\u5E73\u5C40\u4F18\u5148\uFF0C\u5E76\u6309\u738B\u51A0\u987A\u5E8F\u6700\u5148\u884C\u52A8\u3002\u6BCF\u4E2A\u8D35\u65CF\u533A +1 \u91D1\u5E01\u3002\u53D1\u52A8\u4E30\u88D5\u65F6\u9001\u51FA\u53CC\u500D\u9B45\u529B\u91D1\u5E01\u3002", es: "Toma la corona: desempatas y act\xFAas primero por orden de corona. +1 moneda por distrito noble. Con Esplendor, reparte el doble de Carisma." }, "m"),
  mage: C(5, "green", 2, 4, "05-mage", "Mage", "\u6CD5", "Maga", { en: "Swap non-agent cards with a player, or discard cards and draw that many +1.", zh: "\u4E0E\u73A9\u5BB6\u4EA4\u6362\u975E\u89D2\u8272\u724C\uFF0C\u6216\u5F03\u4EFB\u610F\u5F20\u724C\u5E76\u62BD\u76F8\u540C\u6570\u91CF +1\u3002", es: "Cambia cartas que no sean personajes con un jugador, o descarta las que quieras y roba esa cantidad +1." }, "f"),
  princess: C(6, "gold", 1, 6, "06-duchess", "Princess", "\u516C", "Princesa", { en: "+1 coin per character you control. Reserve an unpicked character for next round, free.", zh: "\u6BCF\u63A7\u5236 1 \u4E2A\u89D2\u8272 +1 \u91D1\u5E01\u3002\u6307\u5B9A 1 \u4E2A\u672A\u9009\u89D2\u8272\uFF0C\u4E0B\u8F6E\u514D\u8D39\u52A0\u5165\u624B\u724C\u3002", es: "+1 moneda por personaje que controles. Reserva un personaje no elegido para la pr\xF3xima ronda, gratis." }, "f"),
  official: C(7, "gold", 2, 5, "07-official", "Official", "\u5B98", "Oficial", { en: "You and neighbours with a Noble character gain 1 coin. Buy a district for its value +1.", zh: "\u4F60\u4E0E\u62E5\u6709\u8D35\u65CF\u89D2\u8272\u7684\u76F8\u90BB\u73A9\u5BB6\u5404 +1 \u91D1\u5E01\u3002\u53EF\u4ED8\u4EF7\u503C +1 \u8D2D\u4E70\u4ED6\u4EBA\u533A\u57DF\u3002", es: "T\xFA y los vecinos con personaje noble ganan 1 moneda. Compra un distrito por su valor +1." }, "m"),
  merchant: C(8, "green", 0, 5, "08-merchant", "Merchant", "\u5546", "Comerciante", { en: "+1 coin, +1 per Noble character you or neighbours have, +1 per Trade district.", zh: "+1 \u91D1\u5E01\uFF1B\u4F60\u4E0E\u76F8\u90BB\u73A9\u5BB6\u6BCF\u4E2A\u8D35\u65CF\u89D2\u8272 +1\uFF1B\u6BCF\u4E2A\u8D38\u6613\u533A +1\u3002", es: "+1 moneda, +1 por personaje noble tuyo o de vecinos, +1 por distrito de comercio." }, "f"),
  priest: C(9, "blue", 2, 4, "09-priest", "Priest", "\u6559", "Sacerdote", { en: "Once per round, cancel an effect that targets you. +1 coin per Religious district.", zh: "\u6BCF\u8F6E\u4E00\u6B21\uFF0C\u53D6\u6D88\u9488\u5BF9\u4F60\u7684\u6548\u679C\u3002\u6BCF\u4E2A\u5B97\u6559\u533A +1 \u91D1\u5E01\u3002", es: "Una vez por ronda, anula un efecto dirigido a ti. +1 moneda por distrito religioso." }, "m"),
  general: C(10, "blue", 4, 2, "10-general", "General", "\u5C06", "General", { en: "Destroy a district for its value \u22121. +1 coin per Military district.", zh: "\u4ED8\u4EF7\u503C \u22121 \u6467\u6BC1\u4E00\u4E2A\u533A\u57DF\u3002\u6BCF\u4E2A\u519B\u4E8B\u533A +1 \u91D1\u5E01\u3002", es: "Destruye un distrito por su valor \u22121. +1 moneda por distrito militar." }, "m"),
  scholar: C(11, "green", 2, 1, "11-scholar", "Scholar", "\u7814", "Erudita", { en: "Invest up to 2 coins in a district (+value). Earn your total investment each turn.", zh: "\u5411\u4E00\u4E2A\u533A\u57DF\u6295\u5165\u6700\u591A 2 \u91D1\u5E01\uFF08\u589E\u52A0\u4EF7\u503C\uFF09\u3002\u6BCF\u56DE\u5408\u83B7\u5F97\u6295\u8D44\u603B\u989D\u7684\u91D1\u5E01\u3002", es: "Invierte hasta 2 monedas en un distrito (+valor). Cada turno ganas el total invertido." }, "f"),
  builder: C(12, "green", 2, 3, "12-builder", "Builder", "\u5EFA", "Constructora", { en: "Draw 2 extra cards. Build up to 2 districts.", zh: "\u989D\u5916\u62BD 2 \u5F20\u724C\u3002\u6700\u591A\u5EFA\u9020 2 \u4E2A\u533A\u57DF\u3002", es: "Roba 2 cartas extra. Construye hasta 2 distritos." }, "f"),
  twins: C(12, "blue", 3, 3, "12-twins", "Twins", "\u53CC", "Gemelos", { en: "Takes two turns in a row within allotted turn time.", zh: "\u5728\u9650\u5B9A\u56DE\u5408\u65F6\u95F4\u5185\u8FDE\u7EED\u8FDB\u884C\u4E24\u6B21\u56DE\u5408\u3002", es: "Hace dos turnos seguidos dentro del tiempo de turno." }, "m"),
  lucky: C(13, "green", 2, 3, "13-lucky", "Lucky", "\u5E78", "Suertudo", { en: "Pay 1 coin: roll a die (tap early for +1), gain the result \u22121. With the Twins, roll twice and sum.", zh: "\u4ED8 1 \u91D1\u5E01\u63B7\u9AB0\uFF08\u9650\u65F6\u5185\u70B9\u63B7 +1\uFF09\uFF0C\u83B7\u5F97\u70B9\u6570 \u22121\u3002\u540C\u65F6\u63A7\u5236\u53CC\u5219\u63B7\u4E24\u6B21\u76F8\u52A0\u3002", es: "Paga 1 moneda: tira el dado (toca pronto por +1) y gana el resultado \u22121. Con los Gemelos, tira dos veces y s\xFAmalos." }, "m"),
  weaver: C(null, "green", 1, 4, "weaver", "Weaver", "\u7EC7", "Tejedora", { en: "Revealed with your other character: your abilities work twice this round.", zh: "\u4E0E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u4E00\u540C\u63ED\u793A\uFF1A\u672C\u8F6E\u4F60\u7684\u80FD\u529B\u751F\u6548\u4E24\u6B21\u3002", es: "Revelada con tu otro personaje: tus habilidades se aplican dos veces esta ronda." }, "f")
};
function charOf(key) {
  if (CHARS[key]) return CHARS[key];
  const m = /^citizen(\d+)$/.exec(key);
  return m ? CHARS[["citizenA", "citizenB", "citizenC", "citizenD"][Number(m[1]) % 4]] : null;
}
var NOBLE_CHARS = ["king", "official", "princess"];
var CLASSIC = ["banditA", "thief", "mage", "king", "priest", "merchant", "builder", "general"];
var STEPS = [
  [6, ["fighter", "official"]],
  [8, ["princess", "scholar"]],
  [10, ["twins", "lucky"]],
  [13, ["banditB", "citizenA", "citizenB", "citizenC", "citizenD"]]
];
function basePool(n, mode, picks) {
  let list;
  if (mode === "classic") list = [...CLASSIC];
  else if (mode === "all") list = Object.keys(CHARS).filter((k) => k !== "weaver");
  else list = [...CLASSIC, ...STEPS.filter(([min]) => n >= min).flatMap(([, keys]) => keys)];
  if (picks >= 2) list.push("weaver");
  return list;
}
var DISTRICT_LIST = [
  ["temple", "religious", 1, 3, "Temple", "\u795E\u6BBF", "Templo"],
  ["church", "religious", 2, 3, "Church", "\u6559\u5802", "Iglesia"],
  ["monastery", "religious", 3, 3, "Monastery", "\u4FEE\u9053\u9662", "Monasterio"],
  ["cathedral", "religious", 5, 2, "Cathedral", "\u5927\u6559\u5802", "Catedral"],
  ["watchtower", "military", 1, 3, "Watchtower", "\u77AD\u671B\u5854", "Torre de vigilancia"],
  ["prison", "military", 2, 3, "Prison", "\u76D1\u72F1", "Prisi\xF3n"],
  ["barracks", "military", 3, 3, "Barracks", "\u5175\u8425", "Cuartel"],
  ["fortress", "military", 5, 2, "Fortress", "\u8981\u585E", "Fortaleza"],
  ["manor", "noble", 3, 5, "Manor", "\u5E84\u56ED", "Mansi\xF3n"],
  ["castle", "noble", 4, 4, "Castle", "\u57CE\u5821", "Castillo"],
  ["palace", "noble", 5, 3, "Palace", "\u5BAB\u6BBF", "Palacio"],
  ["tavern", "trade", 1, 5, "Tavern", "\u9152\u9986", "Taberna"],
  ["market", "trade", 2, 4, "Market", "\u5E02\u573A", "Mercado"],
  ["trading-post", "trade", 2, 3, "Trading Post", "\u8D38\u6613\u7AD9", "Puesto comercial"],
  ["docks", "trade", 3, 3, "Docks", "\u7801\u5934", "Muelles"],
  ["harbor", "trade", 4, 3, "Harbor", "\u6E2F\u53E3", "Puerto"],
  ["town-hall", "trade", 5, 2, "Town Hall", "\u5E02\u653F\u5385", "Ayuntamiento"],
  [
    "smithy",
    "unique",
    5,
    1,
    "Smithy",
    "\u94C1\u5320\u94FA",
    "Herrer\xEDa",
    { en: "Once per turn: pay 2 coins to draw 3 cards.", zh: "\u6BCF\u56DE\u5408\u4E00\u6B21\uFF1A\u4ED8 2 \u91D1\u5E01\u62BD 3 \u5F20\u724C\u3002", es: "Una vez por turno: paga 2 monedas y roba 3 cartas." }
  ],
  [
    "laboratory",
    "unique",
    5,
    1,
    "Laboratory",
    "\u5B9E\u9A8C\u5BA4",
    "Laboratorio",
    { en: "Once per turn: discard 1 card to gain 2 coins.", zh: "\u6BCF\u56DE\u5408\u4E00\u6B21\uFF1A\u5F03 1 \u5F20\u724C\u83B7\u5F97 2 \u91D1\u5E01\u3002", es: "Una vez por turno: descarta 1 carta y gana 2 monedas." }
  ],
  [
    "school-of-magic",
    "unique",
    6,
    1,
    "School of Magic",
    "\u9B54\u6CD5\u5B66\u9662",
    "Escuela de magia",
    { en: "Counts as every type when characters earn coins.", zh: "\u89D2\u8272\u6309\u7C7B\u578B\u83B7\u5F97\u91D1\u5E01\u65F6\uFF0C\u89C6\u4E3A\u4EFB\u610F\u7C7B\u578B\u3002", es: "Cuenta como todos los tipos cuando los personajes ganan monedas." }
  ],
  [
    "keep",
    "unique",
    3,
    1,
    "Keep",
    "\u5821\u5792",
    "Torre\xF3n",
    { en: "Cannot be destroyed.", zh: "\u4E0D\u80FD\u88AB\u6467\u6BC1\u3002", es: "No se puede destruir." }
  ],
  [
    "dragon-gate",
    "unique",
    6,
    1,
    "Dragon Gate",
    "\u9F99\u95E8",
    "Puerta del drag\xF3n",
    { en: "+2 points at the end of the game.", zh: "\u6E38\u620F\u7ED3\u675F\u65F6\u989D\u5916 +2 \u5206\u3002", es: "+2 puntos al final de la partida." }
  ],
  [
    "haunted-quarter",
    "unique",
    2,
    1,
    "Haunted Quarter",
    "\u9B3C\u8857",
    "Barrio encantado",
    { en: "Counts as any one type for the all-types bonus.", zh: "\u8BA1\u7B97\u4E94\u79CD\u7C7B\u578B\u5956\u52B1\u65F6\u53EF\u89C6\u4E3A\u4EFB\u610F\u4E00\u79CD\u7C7B\u578B\u3002", es: "Cuenta como cualquier tipo para el bonus de los cinco tipos." }
  ],
  [
    "library",
    "unique",
    6,
    1,
    "Library",
    "\u56FE\u4E66\u9986",
    "Biblioteca",
    { en: "When you draw cards to gather, keep them all.", zh: "\u62BD\u724C\u6536\u96C6\u8D44\u6E90\u65F6\uFF0C\u5168\u90E8\u4FDD\u7559\u3002", es: "Al robar para recolectar, te quedas con todas." }
  ],
  [
    "map-room",
    "unique",
    5,
    1,
    "Map Room",
    "\u5730\u56FE\u5BA4",
    "Sala de mapas",
    { en: "+1 point per card in your hand at the end.", zh: "\u6E38\u620F\u7ED3\u675F\u65F6\u624B\u4E2D\u6BCF\u5F20\u724C +1 \u5206\u3002", es: "+1 punto por cada carta en la mano al final." }
  ],
  [
    "imperial-treasury",
    "unique",
    5,
    1,
    "Imperial Treasury",
    "\u7687\u5BB6\u5B9D\u5E93",
    "Tesoro imperial",
    { en: "+1 point per coin you have at the end.", zh: "\u6E38\u620F\u7ED3\u675F\u65F6\u6BCF\u679A\u91D1\u5E01 +1 \u5206\u3002", es: "+1 punto por cada moneda al final." }
  ],
  [
    "statue",
    "unique",
    3,
    1,
    "Statue",
    "\u96D5\u50CF",
    "Estatua",
    { en: "+5 points if you hold the crown at the end.", zh: "\u6E38\u620F\u7ED3\u675F\u65F6\u82E5\u6301\u6709\u738B\u51A0 +5 \u5206\u3002", es: "+5 puntos si tienes la corona al final." }
  ]
];
var DISTRICTS2 = DISTRICT_LIST;
var DISTRICT = Object.fromEntries(
  DISTRICT_LIST.map((row) => {
    const [key, type, cost, , en, zh, es, note] = row;
    const noteObj = note && typeof note === "object" ? note : null;
    return [key, { key, type, cost, en, zh, es, note: noteObj, art: `sultan/district-${key}.webp` }];
  })
);
var EVENTS = {
  marriage: {
    en: "Date",
    zh: "\u7EA6\u4F1A",
    es: "Cita",
    stat: "charisma",
    ab: {
      en: "Your turn: two revealed characters (one yours) each roll die + Charisma. If yours is higher, they are a couple and are always picked together. Finish within 4 rounds (or be executed).",
      zh: "\u4F60\u7684\u56DE\u5408\uFF1A\u4E24\u4E2A\u5DF2\u63ED\u793A\u89D2\u8272\uFF08\u81F3\u5C11\u4E00\u4E2A\u662F\u4F60\u7684\uFF09\u5404\u63B7\u9AB0 + \u9B45\u529B\u3002\u4F60\u66F4\u9AD8\u5219\u4ED6\u4EEC\u5728\u4E00\u8D77\uFF0C\u4E4B\u540E\u5FC5\u987B\u4E00\u8D77\u88AB\u9009\u30024 \u8F6E\u5185\u5B8C\u6210\uFF08\u5426\u5219\u88AB\u5904\u51B3\uFF09\u3002",
      es: "Tu turno: dos personajes revelados (uno tuyo) tiran dado + Carisma. Si el tuyo gana, forman pareja y siempre se eligen juntos. Completa en 4 rondas (o ser\xE1s ejecutado)."
    }
  },
  conquest: {
    en: "Conquest",
    zh: "\u5F81\u670D",
    es: "Conquista",
    stat: "combat",
    ab: {
      en: "Your turn: attack a district (resolved at round end). Both sides roll: die + Combat (+ ally) vs die + Combat + the district\u2019s value + 1 per Military district in the defender\u2019s city. Finish within 4 rounds (or be executed).",
      zh: "\u4F60\u7684\u56DE\u5408\uFF1A\u8FDB\u653B\u4E00\u4E2A\u533A\u57DF\uFF08\u56DE\u5408\u7ED3\u675F\u65F6\u7ED3\u7B97\uFF09\u3002\u53CC\u65B9\u63B7\u9AB0\uFF1A\u9AB0\u5B50 + \u6218\u6597\u529B\uFF08+ \u76DF\u53CB\uFF09\u5BF9\u6BD4 \u9AB0\u5B50 + \u6218\u6597\u529B + \u533A\u57DF\u4EF7\u503C + \u9632\u5B88\u65B9\u6BCF\u4E2A\u519B\u4E8B\u533A +1\u30024 \u8F6E\u5185\u5B8C\u6210\uFF08\u5426\u5219\u88AB\u5904\u51B3\uFF09\u3002",
      es: "Tu turno: ataca un distrito (se resuelve al fin de ronda). Ambos tiran: dado + Combate (+ aliado) contra dado + Combate + valor del distrito + 1 por distrito militar en la ciudad defensora. Completa en 4 rondas (o ser\xE1s ejecutado)."
    }
  },
  pyrrhic: {
    en: "Pyrrhic",
    zh: "\u60E8\u70C8",
    es: "P\xEDrrica",
    stat: "combat",
    ab: {
      en: "During math/auction or before the turns: challenge a player. They may refuse for coins by your tier (that gold goes to you). If they accept: bet 1\u20135 coins, pick champions, both roll die + Combat. The loser\u2019s character is executed. A challenged player who also holds Pyrrhic breaks theirs too if a character in the duel meets their tier. Finish within 4 rounds (or be executed).",
      zh: "\u7B54\u9898/\u62CD\u5356\u6216\u56DE\u5408\u5F00\u59CB\u524D\uFF1A\u6311\u6218\u4E00\u540D\u73A9\u5BB6\u3002\u5BF9\u65B9\u53EF\u6309\u4F60\u7684\u6555\u4EE4\u54C1\u9636\u82B1\u91D1\u5E01\u62D2\u7EDD\uFF08\u91D1\u5E01\u5F52\u4F60\uFF09\u3002\u82E5\u63A5\u53D7\uFF1A\u4E0B\u6CE8 1\u20135 \u91D1\u5E01\uFF0C\u5404\u9009\u51A0\u519B\uFF0C\u53CC\u65B9\u63B7\u9AB0 + \u6218\u6597\u529B\u3002\u8F93\u65B9\u89D2\u8272\u88AB\u5904\u51B3\u3002\u88AB\u6311\u6218\u65B9\u82E5\u4E5F\u6301\u6709\u60E8\u70C8\uFF0C\u4E14\u51B3\u6597\u573A\u4E0A\u6709\u8DB3\u591F\u54C1\u9636\u7684\u89D2\u8272\uFF0C\u5176\u6555\u4EE4\u4E00\u5E76\u6253\u7834\u30024 \u8F6E\u5185\u5B8C\u6210\uFF08\u5426\u5219\u88AB\u5904\u51B3\uFF09\u3002",
      es: "Durante mates/subasta o antes de los turnos: desaf\xEDa a un jugador. Puede negarse pagando seg\xFAn tu rango (el oro es tuyo). Si acepta: apuesta 1\u20135 monedas, elegid campeones, ambos tiran dado + Combate. El perdedor ejecuta su personaje. Si el retado tambi\xE9n tiene P\xEDrrica y en el duelo hay un personaje de rango suficiente, rompe la suya. Completa en 4 rondas (o ser\xE1s ejecutado)."
    }
  },
  extravagance: {
    en: "Extravagance",
    zh: "\u4E30\u88D5",
    es: "Esplendor",
    stat: "charisma",
    ab: {
      en: "Your turn: take coins equal to your characters\u2019 Charisma from the bank and hand them to other players. Finish within 4 rounds (or be executed).",
      zh: "\u4F60\u7684\u56DE\u5408\uFF1A\u4ECE\u94F6\u884C\u62FF\u7B49\u540C\u4E8E\u4F60\u89D2\u8272\u9B45\u529B\u603B\u548C\u7684\u91D1\u5E01\uFF0C\u5206\u7ED9\u5176\u4ED6\u73A9\u5BB6\u30024 \u8F6E\u5185\u5B8C\u6210\uFF08\u5426\u5219\u88AB\u5904\u51B3\uFF09\u3002",
      es: "Tu turno: toma del banco monedas iguales al Carisma total de tus personajes y rep\xE1rtelas a otros jugadores. Completa en 4 rondas (o ser\xE1s ejecutado)."
    }
  }
};

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/party/games/sultan/rules.js
var DRAFT_S = 25;
var AUCTION_S = 120;
var QUIZ_N = 3;
var quizCount = (s) => (s.round === 1 ? 1 : QUIZ_N) * s.st.picks;
var quizGift = (s) => s.round === 1 && s.st.math !== "off" ? 2 * s.st.picks : 0;
var TURN_S = 50;
var CALL_PAUSE_S = 2;
var PROMPT_S = 15;
var PYRRHIC_S = 15;
var DICE_S = 5;
var RESULT_SHOW_S = 3;
var MAX_NUMBER = 13;
var settingsOf = (n, raw = {}) => {
  const picks = raw.picks === 1 || raw.picks === 2 ? raw.picks : n <= 3 ? 2 : 1;
  const mode = raw.mode === "says" || raw.mode === "madness" ? "madness" : "classic";
  const events = raw.events === "on" || mode === "madness";
  const kinds = Object.keys(EVENTS).filter((k) => raw[k] !== false);
  const goal = [6, 7, 8, 9, 16].includes(raw.goal) ? raw.goal : n <= 3 ? 8 : 7;
  return {
    picks,
    mode,
    pool: ["classic", "all"].includes(raw.pool) ? raw.pool : "auto",
    events: events ? kinds.length || mode !== "madness" ? kinds : Object.keys(EVENTS) : [],
    goal,
    wave: n <= 7 ? 1 : 4,
    // One district set per 8 players (ceil): 20 → 3, 64 → 8.
    // Goal 16 (4×4 cities) doubles the district pool so the longer game stays stocked.
    decks: Math.max(1, Math.ceil(n / 8)) * (goal === 16 ? 2 : 1),
    turnS: [30, 45, 60, 90, 120].includes(raw.turnSeconds) ? raw.turnSeconds : TURN_S,
    select: raw.select === "pick" ? "pick" : "auction",
    math: raw.math === "off" ? "off" : "on",
    mathPools: normalizePools(raw.mathPools),
    // Default on: once-per-round civil exam (one easy/medium cubes or ledger → free district).
    civil: raw.civil === "off" ? "off" : "on",
    // Default on: dates / marriage only between male and female characters.
    heteroDates: raw.heteroDates !== false
  };
};
function canDatePair(s, a, b) {
  if (!a || !b || a === b) return false;
  if (!s.st || s.st.heteroDates === false) return true;
  const ga = charOf(a) && charOf(a).gender;
  const gb = charOf(b) && charOf(b).gender;
  return Boolean(ga && gb && ga !== gb);
}
var ownerOf = (s, card) => s.owner[card] || null;
var numberOf = (card) => charOf(card).n;
function districtLetter(i) {
  let n = i + 1;
  let out = "";
  while (n > 0) {
    const r3 = (n - 1) % 26;
    out = String.fromCharCode(65 + r3) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}
var letterOf = (s, id) => s.seats.includes(id) ? districtLetter(s.seats.indexOf(id)) : "?";
var TIMED_PHASES = ["draft", "auction", "pyrrhic", "call", "conquest"];
var RESUME_FALLBACK_S = 15;
function resumeClock(s, ctx, held) {
  if (held > 0) s.deadline = ctx.now + held;
  else s.deadline = !s.over && TIMED_PHASES.includes(s.phase) ? ctx.now + duration(ctx, RESUME_FALLBACK_S) : 0;
}
function holdDeadline(s, ctx) {
  if (s.heldMs != null) return;
  s.heldMs = s.deadline && s.deadline > ctx.now ? s.deadline - ctx.now : 0;
}
function beginResultShow(s, ctx, after) {
  s.afterResult = after || "resume";
  s.resultUntil = ctx.now + duration(ctx, RESULT_SHOW_S);
  s.deadline = s.resultUntil;
}
function finishResultShow(s, ctx) {
  const after = s.afterResult || "resume";
  const held = s.heldMs || 0;
  s.afterResult = null;
  s.resultUntil = null;
  s.heldMs = null;
  s.rolls = [];
  if (after === "startCalling") return startCalling(s, ctx);
  if (after === "nextConquest") return nextConquest(s, ctx);
  resumeClock(s, ctx, held);
  return void 0;
}
function beginDice(s, ctx, spec) {
  const [whoA, whoB] = spec.rollers || [];
  if (!whoA) return;
  holdDeadline(s, ctx);
  const sides = {
    a: { who: whoA, launched: false, bonus: 0, face: null, fortune: null }
  };
  if (whoB) sides.b = { who: whoB, launched: false, bonus: 0, face: null, fortune: null };
  s.dice = {
    kind: spec.kind,
    meta: spec.meta || {},
    after: spec.after,
    sides,
    deadline: ctx.now + duration(ctx, DICE_S),
    revealed: false
  };
  s.deadline = s.dice.deadline + duration(ctx, 4);
}
var diceHasPlayer = (d, id) => Boolean(d && Object.values(d.sides || {}).some((side) => side.who === id));
function launchDice(s, ctx, id) {
  const d = s.dice;
  if (!d || d.revealed) return false;
  const next = Object.values(d.sides).find((side) => side.who === id && !side.launched);
  if (!next) return false;
  next.launched = true;
  next.bonus = ctx.now < d.deadline ? 1 : 0;
  if (Object.values(d.sides).every((side) => side.launched)) settleDice(s, ctx);
  return true;
}
function forceLaunchRemaining(s, ctx) {
  const d = s.dice;
  if (!d || d.revealed) return false;
  for (const side of Object.values(d.sides)) {
    if (!side.launched) {
      side.launched = true;
      side.bonus = 0;
    }
  }
  settleDice(s, ctx);
  return true;
}
function fortuneRoll(ctx) {
  const d1 = roll(ctx);
  const d2 = roll(ctx);
  const doubles = d1 === d2;
  return {
    faces: [d1, d2],
    face: doubles ? d1 + d2 : Math.max(d1, d2),
    doubles,
    best: doubles ? null : d1 >= d2 ? 0 : 1
  };
}
function sideUsesFortune(s, d, key) {
  if (!madnessMode(s) || !d) return false;
  if (d.after === "gamble") return true;
  if (d.after === "marriage") {
    const card = key === "a" ? d.meta && d.meta.mine : d.meta && d.meta.other;
    return card === "lucky";
  }
  if (d.after === "duel" && s.duel) {
    const card = key === "a" ? s.duel.champA : s.duel.champB;
    return card === "lucky";
  }
  if (d.after === "conquest") {
    const c = s.conquests && d.meta && s.conquests[d.meta.index];
    if (!c) return false;
    const who = key === "a" ? c.attacker : c.defender;
    return Boolean(who && (s.hold[who] || []).includes("lucky"));
  }
  return false;
}
function assignSideFace(s, ctx, d, key) {
  const side = d.sides[key];
  if (!side) return;
  if (sideUsesFortune(s, d, key)) {
    const f = fortuneRoll(ctx);
    side.face = f.face;
    side.fortune = f;
    return;
  }
  if (d.after === "gamble" && d.meta && d.meta.twins) {
    const d1 = roll(ctx);
    const d2 = roll(ctx);
    side.face = d1 + d2;
    side.fortune = { faces: [d1, d2], face: d1 + d2, doubles: false, best: null, twinsSum: true };
    return;
  }
  side.face = roll(ctx);
  side.fortune = null;
}
function settleDice(s, ctx) {
  const d = s.dice;
  if (!d || d.revealed) return;
  for (const key of Object.keys(d.sides)) assignSideFace(s, ctx, d, key);
  d.revealed = true;
  d.revealAt = ctx.now;
  const fortune = Object.values(d.sides).some((side) => side.fortune && side.fortune.faces);
  s.deadline = d.revealAt + (fortune ? 1800 : 1300);
}
function sideTotal(s, key, base) {
  const side = s.dice && s.dice.sides && s.dice.sides[key];
  if (!side) return base || 0;
  return (side.face || 0) + (side.bonus || 0) + (base || 0);
}
function packDieSide(side, extra = {}) {
  if (!side) return null;
  return {
    ...extra,
    die: side.face,
    bonus: side.bonus,
    fortune: side.fortune || null
  };
}
function resumeAfterGambleDice(s, ctx) {
  const held = s.heldMs || 0;
  s.heldMs = null;
  s.dice = null;
  resumeClock(s, ctx, held);
}
function applyDiceOutcome(s, ctx) {
  const d = s.dice;
  if (!d || !d.sides || !d.sides.a) {
    s.dice = null;
    return;
  }
  if (d.after === "gamble") {
    const id = d.meta && d.meta.gambler;
    const side = d.sides.a;
    const won = Math.max(0, (side.face || 0) + (side.bonus || 0) - 1);
    if (id) {
      gainGold(s, id, won);
      s.rolls = [
        {
          kind: "lucky",
          a: packDieSide(side, { who: id, card: "lucky", total: won }),
          at: ctx.now
        }
      ];
      log(s, { kind: "gamble", actor: id, n: won });
    }
    resumeAfterGambleDice(s, ctx);
    return;
  }
  if (!d.sides.b) {
    s.dice = null;
    return;
  }
  if (d.after === "marriage") {
    const { suitor, mine, other } = d.meta || {};
    const otherOwner = d.meta.otherOwner || ownerOf(s, other);
    const chaMine = mine ? charismaOf(s, mine) : 0;
    const chaOther = other ? charismaOf(s, other) : 0;
    let a = sideTotal(s, "a", chaMine);
    let b = sideTotal(s, "b", chaOther);
    while (a === b) {
      assignSideFace(s, ctx, d, "a");
      assignSideFace(s, ctx, d, "b");
      a = sideTotal(s, "a", chaMine);
      b = sideTotal(s, "b", chaOther);
    }
    s.rolls = [
      {
        kind: "marriage",
        command: commandSnap(s, suitor, "marriage"),
        a: packDieSide(d.sides.a, { who: suitor, card: mine, total: a }),
        b: packDieSide(d.sides.b, { who: otherOwner, card: other, total: b }),
        ok: a > b,
        at: ctx.now
      }
    ];
    if (a > b && canFormMarriage(s, mine, other)) {
      linkMarriage(s, mine, other);
      cue(s, "married");
      log(s, { kind: "married", actor: suitor, card: mine, other });
      autoBreakCommand(s, ctx, suitor, "marriage");
      if (otherOwner && otherOwner !== suitor) maybeBreakCommand(s, ctx, otherOwner, "marriage", [mine, other]);
    } else log(s, { kind: "date_failed", actor: suitor, card: mine, other });
    s.dice = null;
    beginResultShow(s, ctx, "resume");
    return;
  }
  if (d.after === "conquest") {
    const c = s.conquests && s.conquests[d.meta && d.meta.index];
    if (!c) {
      s.dice = null;
      s.heldMs = null;
      return nextConquest(s, ctx);
    }
    const attack = sideTotal(s, "a", combatOf(s, c.attacker) + combatOf(s, c.ally));
    const wall = valueOf(s, c.uid);
    const military = typeCount(s, c.defender, "military");
    const defend = sideTotal(s, "b", combatOf(s, c.defender) + combatOf(s, c.defAlly) + wall + military);
    s.rolls = [
      {
        kind: "conquest",
        command: commandSnap(s, c.attacker, "conquest"),
        a: packDieSide(d.sides.a, {
          who: c.attacker,
          ally: c.ally,
          cards: (s.hold[c.attacker] || []).filter((k) => s.revealed[k]),
          allyCards: c.ally ? (s.hold[c.ally] || []).filter((k) => s.revealed[k]) : [],
          total: attack
        }),
        b: packDieSide(d.sides.b, {
          who: c.defender,
          ally: c.defAlly,
          cards: (s.hold[c.defender] || []).filter((k) => s.revealed[k]),
          allyCards: c.defAlly ? (s.hold[c.defAlly] || []).filter((k) => s.revealed[k]) : [],
          wall,
          military,
          total: defend
        }),
        card: s.cards[c.uid],
        won: attack > defend && !blocksDup(s, c.attacker, s.cards[c.uid]),
        at: ctx.now
      }
    ];
    s.dice = null;
    if (attack > defend && !blocksDup(s, c.attacker, s.cards[c.uid])) {
      const uid = c.uid;
      const taken = s.cards[uid];
      moveDistrict(s, c.defender, c.attacker, uid);
      cue(s, "conquered");
      log(s, { kind: "conquered", actor: c.attacker, target: c.defender, card: taken });
      noteHit(s, c.defender, {
        kind: "conquered",
        actor: c.attacker,
        card: taken,
        roles: (s.hold[c.attacker] || []).filter((k) => s.revealed[k])
      });
      autoBreakCommand(s, ctx, c.attacker, "conquest");
      if (c.ally) maybeBreakConquestByDistrict(s, ctx, c.ally, uid);
    } else log(s, { kind: "held", actor: c.defender, target: c.attacker, card: s.cards[c.uid] });
    beginResultShow(s, ctx, "nextConquest");
    return;
  }
  if (d.after === "duel") {
    if (!s.duel) {
      s.dice = null;
      s.heldMs = null;
      return;
    }
    const { a, b, bet, champA, champB } = s.duel;
    const combatA = champA && charOf(champA) ? charOf(champA).combat : 0;
    const combatB = champB && charOf(champB) ? charOf(champB).combat : 0;
    let ra = sideTotal(s, "a", combatA);
    let rb = sideTotal(s, "b", combatB);
    while (ra === rb) {
      assignSideFace(s, ctx, d, "a");
      assignSideFace(s, ctx, d, "b");
      ra = sideTotal(s, "a", combatA);
      rb = sideTotal(s, "b", combatB);
    }
    const [win, loseCard, lose] = ra > rb ? [a, champB, b] : [b, champA, a];
    s.gold[a] -= bet;
    s.gold[b] -= bet;
    const pot = gainCommandGold(s, win, bet * 2);
    s.rolls = [
      {
        kind: "pyrrhic",
        command: commandSnap(s, a, "pyrrhic"),
        a: packDieSide(d.sides.a, { who: a, card: champA, total: ra }),
        b: packDieSide(d.sides.b, { who: b, card: champB, total: rb }),
        lost: loseCard,
        at: ctx.now
      }
    ];
    if (lose && loseCard) removeCard(s, lose, loseCard);
    log(s, { kind: "duel", actor: win, target: lose, card: loseCard, n: pot });
    autoBreakCommand(s, ctx, a, "pyrrhic");
    maybeBreakCommand(s, ctx, b, "pyrrhic", [champA, champB].filter(Boolean));
    cue(s, "duel_end");
    s.duel = null;
    s.dice = null;
    beginResultShow(s, ctx, "startCalling");
  }
}
var statOf = (card, stat) => charOf(card)[stat];
var madnessMode = (s) => Boolean(s.st && (s.st.mode === "madness" || s.st.mode === "says"));
function charismaOf(s, key) {
  const c = charOf(key);
  if (!c) return 0;
  let n = c.charisma || 0;
  if (key !== "weaver" && madnessMode(s)) {
    const who = ownerOf(s, key);
    if (who && (s.hold[who] || []).includes("weaver")) n += 4;
  }
  return n;
}
function extravaganceTotal(s, id) {
  const base = (s.hold[id] || []).reduce((n, k) => n + charismaOf(s, k), 0);
  return (s.hold[id] || []).includes("king") ? base * 2 : base;
}
function resetTurnGains(s) {
  s.turnGain = Object.fromEntries((s.seats || []).map((id) => [id, 0]));
}
function gainGold(s, id, n) {
  const amt = Math.max(0, Math.floor(Number(n) || 0));
  if (!amt || !id) return 0;
  s.gold[id] = (s.gold[id] || 0) + amt;
  if (!s.turnGain) s.turnGain = {};
  s.turnGain[id] = (s.turnGain[id] || 0) + amt;
  return amt;
}
function holdsMerchant(s, id) {
  return madnessMode(s) && Boolean(id) && (s.hold[id] || []).includes("merchant");
}
function gainCommandGold(s, id, n) {
  const amt = Math.max(0, Math.floor(Number(n) || 0));
  if (!amt || !id) return 0;
  return gainGold(s, id, holdsMerchant(s, id) ? amt * 2 : amt);
}
function extravaganceKingRuin(s, id) {
  if (!madnessMode(s) || !(s.hold[id] || []).includes("king")) return;
  const lost = s.gold[id] || 0;
  if (lost <= 0) return;
  s.gold[id] = 0;
  log(s, { kind: "king_ruin", actor: id, n: lost });
}
function applyRobinHood(s, ctx, thief, victim, n) {
  if (!madnessMode(s) || !thief || n <= 0) return;
  const others = activeSeats(s).filter((p) => p !== thief && p !== victim).sort((a, b) => (s.gold[a] || 0) - (s.gold[b] || 0) || String(a).localeCompare(String(b)));
  const k = Math.floor(others.length / 2);
  const recipients = others.slice(0, k);
  for (const p of recipients) gainGold(s, p, n);
  if (recipients.length) log(s, { kind: "robin", actor: thief, n, score: recipients.length });
  autoBreakCommand(s, ctx, thief, "extravagance");
}
function resolveExtravagance(s, ctx, id, gifts) {
  const total = extravaganceTotal(s, id);
  const sum = Object.entries(gifts || {}).reduce(
    (n, [p, v]) => n + (p !== id && s.seats.includes(p) ? Math.max(0, Math.floor(Number(v) || 0)) : 0),
    0
  );
  if (sum !== total) return false;
  for (const [p, v] of Object.entries(gifts || {})) {
    if (p !== id && s.seats.includes(p)) gainCommandGold(s, p, v);
  }
  log(s, { kind: "extravagance", actor: id, n: total });
  extravaganceKingRuin(s, id);
  holdDeadline(s, ctx);
  s.rolls = [
    {
      kind: "extravagance",
      command: commandSnap(s, id, "extravagance"),
      a: { who: id, total, cards: (s.hold[id] || []).filter((k) => s.revealed[k]) },
      gifts: Object.fromEntries(Object.entries(gifts || {}).filter(([p, v]) => p !== id && s.seats.includes(p) && v > 0)),
      at: ctx.now
    }
  ];
  cue(s, "extravagance");
  autoBreakCommand(s, ctx, id, "extravagance");
  beginResultShow(s, ctx, "resume");
  return true;
}
function partnersOf(s, key) {
  const m = s.married && s.married[key];
  if (!m) return [];
  return Array.isArray(m) ? m.filter(Boolean) : [m];
}
function marriageBundle(s, key) {
  const seen = /* @__PURE__ */ new Set();
  const q = [key];
  while (q.length) {
    const k = q.shift();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    for (const p of partnersOf(s, k)) if (!seen.has(p)) q.push(p);
  }
  return [...seen];
}
function canAcceptSpouse(s, key) {
  const n = partnersOf(s, key).length;
  if (n === 0) return true;
  return key === "twins" && madnessMode(s) && n < 2;
}
function canFormMarriage(s, a, b) {
  if (!a || !b || a === b || !s.owner[a] || !s.owner[b]) return false;
  const na = partnersOf(s, a).length;
  const nb = partnersOf(s, b).length;
  if (na === 0 && nb === 0) return true;
  if (na > 0 && nb > 0) return false;
  if (na === 1 && nb === 0) return a === "twins" && madnessMode(s);
  if (nb === 1 && na === 0) return b === "twins" && madnessMode(s);
  return false;
}
function writePartners(s, key, list) {
  if (!list.length) delete s.married[key];
  else if (list.length === 1) s.married[key] = list[0];
  else s.married[key] = list;
}
function linkMarriage(s, a, b) {
  s.married = { ...s.married };
  writePartners(s, a, [...partnersOf(s, a), b]);
  writePartners(s, b, [...partnersOf(s, b), a]);
}
function clearMarriageFor(s, key) {
  s.married = { ...s.married };
  for (const p of partnersOf(s, key)) writePartners(s, p, partnersOf(s, p).filter((x) => x !== key));
  delete s.married[key];
}
function takeMarriageGroup(s, key, available) {
  const avail = new Set(available);
  return marriageBundle(s, key).filter((k) => avail.has(k));
}
function marriageLotPrimary(s, key, available) {
  const take = takeMarriageGroup(s, key, available);
  if (!take.length) return null;
  return [...take].sort((a, b) => (numberOf(a) ?? 99) - (numberOf(b) ?? 99) || String(a).localeCompare(String(b)))[0];
}
function collapseCoupleBids(s, raw, lots) {
  const avail = lots || s.auction && s.auction.lots || [];
  const out = {};
  for (const [key, v] of Object.entries(raw || {})) {
    const n = Math.floor(Number(v) || 0);
    if (n <= 0) continue;
    const primary = marriageLotPrimary(s, key, avail);
    if (!primary) continue;
    out[primary] = (out[primary] || 0) + n;
  }
  return out;
}
function marriagePickCost(s, take) {
  if (s.st.picks >= 2 && take.length > 1) return Math.min(s.st.picks, take.length);
  return 1;
}
var cardOf = (s, uid) => DISTRICT[s.cards[uid]];
var valueOf = (s, uid) => cardOf(s, uid).cost + (s.invest[uid] || 0);
var has = (s, id, key) => s.city[id].some((u) => s.cards[u] === key);
var allowsDupDistricts = (s) => Boolean(s.st && s.st.goal === 16);
var blocksDup = (s, id, key) => !allowsDupDistricts(s) && has(s, id, key);
var roll = (ctx) => 1 + Math.floor(ctx.rng() * 6);
var neighbours = (s, id) => {
  const i = s.seats.indexOf(id);
  const n = s.seats.length;
  return n < 2 ? [] : [.../* @__PURE__ */ new Set([s.seats[(i + n - 1) % n], s.seats[(i + 1) % n]])].filter((p) => p !== id);
};
function setupSultan(seats, ctx, raw = {}) {
  const n = seats.length;
  const st = settingsOf(n, raw);
  const s = {
    seats,
    st,
    gold: {},
    hand: {},
    city: {},
    cards: {},
    invest: {},
    deck: [],
    crown: seats[Math.floor(ctx.rng() * n)],
    round: 0,
    lastRound: false,
    firstDone: null,
    removed: [],
    married: {},
    priestUsed: false,
    reserved: {},
    hold: {},
    owner: {},
    revealed: {},
    prompt: null,
    rolls: [],
    log: [],
    cues: []
  };
  let uid = 0;
  for (let d = 0; d < st.decks; d++) {
    for (const [key, , , copies] of DISTRICTS2) {
      for (let c = 0; c < copies; c++) {
        s.cards[uid] = key;
        s.deck.push(uid);
        uid += 1;
      }
    }
  }
  s.deck = shuffle2(s.deck, ctx.rng);
  for (const id of seats) {
    s.gold[id] = 2;
    s.hand[id] = s.deck.splice(0, 4);
    s.city[id] = [];
  }
  cue(s, "welcome");
  startRound(s, ctx);
  return s;
}
function crownOrder(s) {
  const i = Math.max(0, s.seats.indexOf(s.crown));
  return [...s.seats.slice(i), ...s.seats.slice(0, i)].filter((id) => !isOut(s, id));
}
function roundPool(s) {
  const n = Math.max(1, activeSeats(s).length);
  const pool = basePool(n, s.st.pool, s.st.picks).filter((k) => !s.removed.includes(k));
  let extra = 4;
  while (pool.length < n * s.st.picks + 2) {
    const key = `citizen${extra}`;
    extra += 1;
    if (!s.removed.includes(key)) pool.push(key);
  }
  return pool;
}
var PRACTICE_MAX = 10;
function blankPractice() {
  return { score: 0, asked: 0, q: null, last: null };
}
function resetPractice(s) {
  s.practice = Object.fromEntries(s.seats.map((id) => [id, blankPractice()]));
}
function blankCivil() {
  return { used: false, pack: null, q: null, last: null, won: false, reward: null };
}
function resetCivil(s) {
  s.civil = Object.fromEntries(s.seats.map((id) => [id, blankCivil()]));
}
function ensureCivil(s, id) {
  if (!s.civil) resetCivil(s);
  if (!s.civil[id]) s.civil[id] = blankCivil();
  return s.civil[id];
}
function civilBand(pack, lo, hi) {
  return (pack.questions || []).filter((q) => {
    const d = Number(q.difficulty) || 0;
    return d >= lo && d < hi;
  });
}
function civilSnap(q) {
  return {
    id: q.id,
    difficulty: q.difficulty,
    text: q.text,
    textZh: q.textZh,
    answer: String(q.answer),
    unit: q.unit || "",
    unitZh: q.unitZh || "",
    cubes: q.cubes || null,
    table: q.table || null
  };
}
function pickCivilQ(rng) {
  const packs = [cubesPack, statsPack];
  const order = rng() < 0.5 ? packs : [packs[1], packs[0]];
  for (const pack of order) {
    const easy = civilBand(pack, 1, 2);
    const medium = civilBand(pack, 2, 3);
    const pool = rng() < 0.5 ? easy : medium;
    const fallback = pool.length ? pool : easy.length ? easy : medium;
    if (!fallback.length) continue;
    return {
      pack: pack.id,
      q: civilSnap(fallback[Math.floor(rng() * fallback.length)])
    };
  }
  return null;
}
function exactCivilAnswer(q, value) {
  if (!q) return false;
  const want = Number(String(q.answer).replace(/,/g, "").replace(/−/g, "-"));
  const got = Number(
    String(value == null ? "" : value).trim().replace(/,/g, "").replace(/−/g, "-")
  );
  return Number.isFinite(want) && Number.isFinite(got) && got === want;
}
function canCivilExam(s, id) {
  if (!s.st || s.st.civil === "off") return false;
  if (!canPractice(s, id)) return false;
  const c = ensureCivil(s, id);
  return !c.used;
}
function startCivilExam(s, ctx, id) {
  if (!canCivilExam(s, id)) return false;
  const c = ensureCivil(s, id);
  if (c.q) return true;
  const picked = pickCivilQ(ctx.rng);
  if (!picked) return false;
  c.pack = picked.pack;
  c.q = picked.q;
  c.last = null;
  c.won = false;
  c.reward = null;
  return true;
}
function answerCivilExam(s, ctx, id, value) {
  if (!canCivilExam(s, id)) return false;
  const c = ensureCivil(s, id);
  if (!c.q) {
    if (!startCivilExam(s, ctx, id)) return false;
  }
  const q = c.q;
  if (!q) return false;
  const ok = exactCivilAnswer(q, value);
  c.last = {
    ok,
    given: value == null ? "" : String(value),
    a: q.answer,
    text: q.text,
    textZh: q.textZh,
    unit: q.unit,
    unitZh: q.unitZh
  };
  c.used = true;
  c.q = null;
  if (!ok) {
    log(s, { kind: "civil_fail", actor: id });
    return true;
  }
  c.won = true;
  const [uid] = draw(s, 1);
  if (uid) {
    s.hand[id].push(uid);
    c.reward = { kind: "card", uid, key: s.cards[uid] };
  } else {
    gainGold(s, id, 1);
    c.reward = { kind: "gold", n: 1 };
  }
  log(s, { kind: "civil", actor: id, card: c.reward.kind === "card" ? c.reward.key : null });
  return true;
}
function canPractice(s, id) {
  if (!s.st || s.over || !s.seats.includes(id) || isOut(s, id)) return false;
  if (s.dice) return false;
  if (s.prompt && s.prompt.to === id) return false;
  if (s.phase === "draft" && picksLeft(s, id) > 0) return false;
  if (s.phase === "auction") {
    if (quizLeft(s, id) > 0) return false;
    if (!hasBid(s, id)) return false;
  }
  if (s.phase === "pyrrhic" && canUseEvent(s, id, commandFor(s, id, "pyrrhic"))) return false;
  if (s.phase === "call" && s.turn && s.turn.cards.some((k) => acting(s, id, k))) return false;
  return ["draft", "auction", "pyrrhic", "call", "conquest"].includes(s.phase);
}
function ensurePractice(s, id) {
  if (!s.practice) resetPractice(s);
  if (!s.practice[id]) s.practice[id] = blankPractice();
  if (s.practice[id].asked == null) s.practice[id].asked = 0;
  return s.practice[id];
}
var practiceDone = (p) => (p.asked || 0) >= PRACTICE_MAX;
function startPractice(s, ctx, id) {
  if (!canPractice(s, id)) return false;
  const p = ensurePractice(s, id);
  if (practiceDone(p) || p.q) return false;
  p.q = makeQuestion2(s.st.mathPools, ctx.rng);
  p.last = null;
  return true;
}
function pushMathMiss(s, id, q, given) {
  if (!q) return;
  s.mathMissSeq = (s.mathMissSeq || 0) + 1;
  s.mathMiss = [
    ...(s.mathMiss || []).slice(-15),
    {
      seq: s.mathMissSeq,
      id,
      lines: q.lines,
      given: given == null ? "" : String(given),
      a: q.a
    }
  ];
}
function answerPractice(s, ctx, id, value) {
  if (!canPractice(s, id)) return false;
  const p = ensurePractice(s, id);
  if (practiceDone(p)) return false;
  if (!p.q) p.q = makeQuestion2(s.st.mathPools, ctx.rng);
  const ok = checkAnswer(p.q, value);
  p.last = {
    ok,
    given: value == null ? "" : String(value),
    a: p.q.a,
    lines: p.q.lines,
    pool: p.q.pool
  };
  p.asked = (p.asked || 0) + 1;
  if (ok) p.score += 1;
  else pushMathMiss(s, id, p.q, value);
  p.q = practiceDone(p) ? null : makeQuestion2(s.st.mathPools, ctx.rng);
  return true;
}
function payPractice(s) {
  s.practicePayout = {};
  if (!s.practice) return;
  const order = crownOrder(s);
  const ranked = order.filter((id) => s.practice[id] && s.practice[id].score > 0).sort((a, b) => s.practice[b].score - s.practice[a].score || order.indexOf(a) - order.indexOf(b));
  const n = ranked.length;
  if (!n) return;
  const cap = Math.min(n, 5);
  ranked.forEach((id, i) => {
    let reward = Math.max(0, cap - i);
    const p = s.practice[id];
    const perfect = (p.asked || 0) >= PRACTICE_MAX && p.score >= PRACTICE_MAX;
    if (perfect) reward += 1;
    if (reward < 1) return;
    gainGold(s, id, reward);
    s.practicePayout[id] = {
      n: reward,
      rank: i + 1,
      of: n,
      score: p.score,
      asked: p.asked || 0,
      perfect,
      round: s.round
    };
    log(s, { kind: "practice", actor: id, n: reward, score: p.score });
  });
}
function startRound(s, ctx) {
  s.round += 1;
  resetPractice(s);
  resetCivil(s);
  resetTurnGains(s);
  s.hold = Object.fromEntries(s.seats.map((id) => [id, []]));
  s.owner = {};
  s.revealed = {};
  s.priestUsed = false;
  s.silenced = [];
  s.robbed = {};
  s.conquests = [];
  s.prompt = null;
  s.rolls = [];
  s.turn = null;
  s.calling = -1;
  let pool = roundPool(s);
  s.poolKeys = [...pool];
  for (const [id, key] of Object.entries(s.reserved)) {
    if (pool.includes(key) && s.seats.includes(id)) {
      const pair = takeMarriageGroup(s, key, pool);
      pool = pool.filter((k) => !pair.includes(k));
      for (const k of pair) giveCard(s, id, k);
    }
  }
  s.reserved = {};
  s.plans = {};
  dealCommands(s, ctx);
  cue(s, "round_start");
  if (s.st.select === "auction") return startQuiz(s, ctx, pool);
  s.draft = { order: crownOrder(s), pos: 0, wave: [], available: shuffle2(pool, ctx.rng), picked: {} };
  s.phase = "draft";
  cue(s, "draft");
  return nextWave(s, ctx);
}
var isCitizen = (k) => /^citizen/.test(k);
var newQuiz = (s, ctx) => s.st.math === "off" ? [] : Array.from({ length: quizCount(s) }, () => ({ ...makeQuestion2(s.st.mathPools, ctx.rng), state: null }));
function startQuiz(s, ctx, pool) {
  s.phase = "auction";
  const gift = quizGift(s);
  const earned = {};
  for (const id of activeSeats(s)) {
    earned[id] = gift;
    if (gift > 0) gainGold(s, id, gift);
  }
  s.auction = {
    lots: shuffle2(pool.filter((k) => !isCitizen(k)), ctx.rng),
    citizens: pool.filter(isCitizen),
    quiz: Object.fromEntries(activeSeats(s).map((id) => [id, newQuiz(s, ctx)])),
    earned,
    // Quiz coins are already in treasure; used to migrate mid-game auctions from the old purse model.
    goldSynced: true,
    bids: {},
    won: {}
  };
  s.deadline = ctx.now + duration(ctx, AUCTION_S * s.st.picks);
  cue(s, "draft");
  return void 0;
}
var quizLeft = (s, id) => s.phase === "auction" && s.auction.quiz[id] ? s.auction.quiz[id].filter((q) => !q.state).length : 0;
function answerQuiz(s, ctx, id, index, value) {
  const q = s.phase === "auction" && s.auction.quiz[id] && s.auction.quiz[id][index];
  if (!q || q.state) return false;
  q.given = value == null ? "" : String(value);
  q.state = checkAnswer(q, value) ? "ok" : "wrong";
  if (q.state === "ok") {
    s.auction.earned[id] = (s.auction.earned[id] || 0) + 1;
    gainGold(s, id, 1);
  } else pushMathMiss(s, id, q, value);
  return true;
}
function syncAuctionGold(s) {
  if (!s.auction || s.auction.goldSynced) return;
  if (s.st.math !== "off") {
    for (const id of activeSeats(s)) {
      const n = s.auction.earned[id] || 0;
      if (n > 0) gainGold(s, id, n);
    }
  }
  s.auction.goldSynced = true;
}
var bidCap = (s, id) => {
  syncAuctionGold(s);
  return Math.max(0, s.gold[id] || 0);
};
var hasBid = (s, id) => s.phase === "auction" && Boolean(s.auction.bids[id]);
var canBid = (s, id) => s.phase === "auction" && s.seats.includes(id) && !isOut(s, id) && quizLeft(s, id) === 0;
function cleanBids(s, id, raw) {
  for (const [key, v] of Object.entries(raw || {})) {
    const n = Math.floor(Number(v) || 0);
    if (n <= 0) continue;
    if (!marriageLotPrimary(s, key, s.auction.lots)) return null;
  }
  const bids = collapseCoupleBids(s, raw, s.auction.lots);
  if (Object.values(bids).reduce((a, b) => a + b, 0) > bidCap(s, id)) return null;
  return bids;
}
function placeBids(s, ctx, id, raw) {
  if (!canBid(s, id)) return false;
  const bids = cleanBids(s, id, raw);
  if (!bids) return false;
  s.auction.bids[id] = bids;
  if (activeSeats(s).every((p) => s.auction.bids[p])) resolveAuction(s, ctx);
  return true;
}
function joinLate(s, ctx, id) {
  if (s.over || s.seats.includes(id)) return false;
  s.seats = [...s.seats, id];
  s.gold[id] = 2;
  s.hand[id] = s.deck.splice(0, 4);
  s.city[id] = [];
  s.hold[id] = [];
  if (s.phase === "auction" && s.auction) {
    s.auction.quiz[id] = newQuiz(s, ctx);
    const gift = quizGift(s);
    s.auction.earned[id] = gift;
    if (gift > 0) gainGold(s, id, gift);
  }
  if (s.practice) s.practice[id] = blankPractice();
  if (s.civil) s.civil[id] = blankCivil();
  log(s, { kind: "joined", actor: id });
  return true;
}
function resolveAuction(s, ctx) {
  syncAuctionGold(s);
  const a = s.auction;
  const order = crownOrder(s);
  const left = Object.fromEntries(s.seats.map((id) => [id, s.st.picks]));
  const won = Object.fromEntries(s.seats.map((id) => [id, []]));
  const paid = Object.fromEntries(s.seats.map((id) => [id, 0]));
  let lots = [...a.lots];
  for (const id of s.seats) {
    if (a.bids[id]) a.bids[id] = collapseCoupleBids(s, a.bids[id], a.lots);
  }
  const entries = s.seats.flatMap((id) => Object.entries(a.bids[id] || {}).map(([key, n]) => ({ id, key, n }))).sort((x, y) => y.n - x.n || order.indexOf(x.id) - order.indexOf(y.id));
  const lotBids = {};
  for (const { id, key, n } of entries) (lotBids[key] ||= []).push({ id, n });
  const revealLots = [];
  const awarded = /* @__PURE__ */ new Set();
  for (const { id, key, n } of entries) {
    const purse = (s.gold[id] || 0) - paid[id];
    if (!lots.includes(key) || left[id] < 1 || purse < n) continue;
    const take = takeMarriageGroup(s, key, lots);
    if (!take.length) continue;
    const cost = marriagePickCost(s, take);
    if (cost > left[id]) continue;
    const primary = marriageLotPrimary(s, key, take) || key;
    lots = lots.filter((k) => !take.includes(k));
    for (const k of take) giveCard(s, id, k);
    left[id] -= cost;
    paid[id] += n;
    won[id].push({ key: primary, paid: n, take: [...take] });
    for (const k of take) if (k !== primary) won[id].push({ key: k, paid: 0, with: primary });
    if (!awarded.has(primary)) {
      awarded.add(primary);
      for (const k of take) awarded.add(k);
      revealLots.push({
        key: primary,
        bids: lotBids[primary] || lotBids[key] || [],
        winner: id,
        paid: n,
        take: [...take].sort((a2, b) => (numberOf(a2) ?? 99) - (numberOf(b) ?? 99) || String(a2).localeCompare(String(b)))
      });
    }
  }
  for (const key of Object.keys(lotBids)) {
    if (awarded.has(key)) continue;
    const take = takeMarriageGroup(s, key, a.lots);
    const primary = marriageLotPrimary(s, key, a.lots) || key;
    if (awarded.has(primary)) continue;
    awarded.add(primary);
    revealLots.push({
      key: primary,
      bids: lotBids[key] || [],
      winner: null,
      paid: 0,
      take: take.length ? [...take].sort((a2, b) => (numberOf(a2) ?? 99) - (numberOf(b) ?? 99) || String(a2).localeCompare(String(b))) : [key]
    });
  }
  const PASS_FEE = 1;
  for (const id of activeSeats(s)) {
    const bidMap = a.bids[id];
    const offered = Object.values(bidMap || {}).reduce((sum, n) => sum + (Number(n) || 0), 0);
    if (offered > 0) continue;
    paid[id] = Math.max(paid[id] || 0, PASS_FEE);
  }
  for (const id of s.seats) {
    s.gold[id] = Math.max(0, (s.gold[id] || 0) - paid[id]);
  }
  for (const id of order) {
    while (left[id] > 0 && lots.length) {
      const open = lots.filter((key2) => marriagePickCost(s, takeMarriageGroup(s, key2, lots)) <= left[id]);
      if (!open.length) break;
      const key = open[Math.floor(ctx.rng() * open.length)];
      const take = takeMarriageGroup(s, key, lots);
      const cost = marriagePickCost(s, take);
      lots = lots.filter((k) => !take.includes(k));
      for (const k of take) giveCard(s, id, k);
      left[id] -= cost;
      for (const k of take) won[id].push({ key: k, paid: 0, leftover: true });
    }
  }
  const citizens = [...a.citizens];
  let extra = 4;
  const nextCitizen = () => {
    if (citizens.length) return citizens.shift();
    while (s.removed.includes(`citizen${extra}`) || s.owner[`citizen${extra}`]) extra += 1;
    const key = `citizen${extra}`;
    extra += 1;
    return key;
  };
  const given = [];
  for (const id of order) {
    while (left[id] > 0) {
      const key = nextCitizen();
      giveCard(s, id, key);
      given.push(key);
      won[id].push({ key, paid: 0, citizen: true });
      left[id] -= 1;
    }
  }
  a.won = won;
  a.reveal = { round: s.round, lots: revealLots };
  s.poolKeys = [...a.lots, ...given];
  s.draft = { order, pos: order.length, wave: [], available: lots, picked: {} };
  log(s, { kind: "auction", n: entries.length });
  return afterDraft(s, ctx);
}
function giveCard(s, id, key) {
  s.hold[id] = [...s.hold[id], key];
  s.owner[key] = id;
}
function nextWave(s, ctx) {
  const d = s.draft;
  if (d.pos >= d.order.length) return afterDraft(s, ctx);
  d.wave = d.order.slice(d.pos, d.pos + s.st.wave);
  d.pos += d.wave.length;
  for (const id of d.wave) d.picked[id] = 0;
  s.deadline = ctx.now + duration(ctx, DRAFT_S);
  return void 0;
}
var picksLeft = (s, id) => s.phase === "draft" && s.draft.wave.includes(id) ? s.st.picks - s.draft.picked[id] : 0;
function canPick(s, id, key) {
  const left = picksLeft(s, id);
  if (left < 1 || !s.draft.available.includes(key)) return false;
  return marriagePickCost(s, takeMarriageGroup(s, key, s.draft.available)) <= left;
}
function draftPick(s, ctx, id, key) {
  if (!canPick(s, id, key)) return false;
  const d = s.draft;
  const take = takeMarriageGroup(s, key, d.available);
  d.available = d.available.filter((k) => !take.includes(k));
  for (const k of take) giveCard(s, id, k);
  d.picked[id] += marriagePickCost(s, take);
  if (d.wave.every((w) => d.picked[w] >= s.st.picks)) nextWave(s, ctx);
  return true;
}
function tryStartPendingPyrrhic(s, ctx) {
  const p = s.pendingPyrrhic;
  if (!p) return false;
  s.pendingPyrrhic = null;
  const ev = s.commands && s.commands[p.a];
  const release = () => {
    if (ev && ev.tried === s.round) ev.tried = 0;
  };
  if (!ev || ev.kind !== "pyrrhic" || ev.done || ev.failed) return false;
  if (isOut(s, p.a) || isOut(s, p.b) || !(s.hold[p.b] || []).length) {
    release();
    return false;
  }
  if (!(s.hold[p.a] || []).some((k) => meetsTier(k, ev.frame))) {
    release();
    return false;
  }
  cue(s, "pyrrhic");
  return targetPlayer(s, ctx, { kind: "pyrrhic", actor: p.a, target: p.b });
}
function afterDraft(s, ctx) {
  s.unpicked = [...s.draft.available];
  if (tryStartPendingPyrrhic(s, ctx)) return void 0;
  if (s.seats.some((id) => canUseEvent(s, id, commandFor(s, id, "pyrrhic")))) {
    s.phase = "pyrrhic";
    s.deadline = ctx.now + duration(ctx, PYRRHIC_S);
    cue(s, "pyrrhic_open");
    return void 0;
  }
  return startCalling(s, ctx);
}
var TIER = { brown: 0, green: 1, blue: 2, gold: 3 };
var REWARD = { brown: 4, green: 8, blue: 12, gold: 16 };
function refuseCostForFrame(frame) {
  return 2 + (TIER[frame] || 0);
}
function pyrrhicRefuseCost(s, challengerId) {
  const m = s.commands && s.commands[challengerId];
  const frame = m && m.kind === "pyrrhic" ? m.frame : "brown";
  return refuseCostForFrame(frame);
}
function dateRefuseCostForFrame(frame) {
  return 2 + 2 * (TIER[frame] || 0);
}
function marriageRefuseCost(s, suitorId) {
  const m = s.commands && s.commands[suitorId];
  const frame = m && m.kind === "marriage" ? m.frame : "brown";
  return dateRefuseCostForFrame(frame);
}
var COMMAND_ROUNDS = 4;
var COMMAND_DEAL_EVERY = 4;
var meetsTier = (key, frame) => TIER[charOf(key).frame] >= TIER[frame];
var makeCommand = (kind, frame) => ({ kind, frame, reward: REWARD[frame], tried: 0, done: false });
function maxTierForNumber(num) {
  let best = -1;
  for (const key of Object.keys(CHARS)) {
    const c = CHARS[key];
    if (c.n === num && TIER[c.frame] > best) best = TIER[c.frame];
  }
  return best;
}
function conquestTierCapFromValue(value) {
  if (value >= 5) return TIER.gold;
  if (value >= 4) return TIER.blue;
  if (value >= 3) return TIER.green;
  if (value >= 1) return TIER.brown;
  return -1;
}
function conquestValueMeetsFrame(value, frame) {
  const need = TIER[frame] || 0;
  const cap = conquestTierCapFromValue(value);
  if (need === 0) return cap === 0;
  return cap >= need;
}
function maybeBreakConquestByDistrict(s, ctx, who, uid) {
  const conquest = commandFor(s, who, "conquest");
  if (!conquest || !conquestValueMeetsFrame(valueOf(s, uid), conquest.frame)) return;
  autoBreakCommand(s, ctx, who, "conquest");
}
function conquestTargets(s, id) {
  const ev = commandFor(s, id, "conquest");
  if (!ev) return [];
  return s.seats.filter((p) => p !== id).flatMap(
    (p) => s.city[p].filter((u) => !blocksDup(s, id, s.cards[u]) && conquestValueMeetsFrame(valueOf(s, u), ev.frame)).map((u) => ({ owner: p, uid: u }))
  );
}
var isOut = (s, id) => Boolean(s.out && s.out[id]);
var activeSeats = (s) => s.seats.filter((id) => !isOut(s, id));
function commandsBag(s) {
  if (!s.commands && s.missions) s.commands = s.missions;
  if (!s.commands) s.commands = {};
  return s.commands;
}
var commandFor = (s, id, kind) => {
  const m = commandsBag(s)[id];
  return m && !m.done && !m.failed && (!kind || m.kind === kind) ? m : null;
};
function canUseEvent(s, id, ev) {
  return Boolean(ev) && !ev.done && ev.tried !== s.round && !isOut(s, id) && s.hold[id].some((k) => meetsTier(k, ev.frame));
}
function payEvent(s, id, ev) {
  ev.tried = s.round;
}
var isMadness = (s) => madnessMode(s);
function buildCommandDeck(kinds, n, rng) {
  const counts = commandTierCounts(n);
  const deck = [];
  for (const kind of kinds) {
    for (const [frame, copies] of Object.entries(counts)) {
      for (let i = 0; i < copies; i++) deck.push({ kind, frame });
    }
  }
  return shuffle2(deck, rng);
}
function ensureCommandPool(s, ctx) {
  if (isMadness(s)) {
    if (!s.says) {
      const deck = buildCommandDeck(s.st.events, s.seats.length, ctx.rng);
      s.says = { deck, broken: [], total: deck.length, result: null };
    }
    return s.says.deck;
  }
  if (!s.commandPool) {
    s.commandPool = buildCommandDeck(s.st.events, s.seats.length, ctx.rng);
    s.commandBroken = [];
  }
  return s.commandPool;
}
function drawCard(s, ctx) {
  const pool = ensureCommandPool(s, ctx);
  return pool.length ? pool.shift() : null;
}
function dealCommands(s, ctx) {
  if (!s.st.events.length) return;
  if ((s.round - 1) % COMMAND_DEAL_EVERY !== 0) return;
  commandsBag(s);
  ensureCommandPool(s, ctx);
  for (const id of activeSeats(s)) {
    if (commandFor(s, id)) continue;
    const c = drawCard(s, ctx);
    s.commands[id] = c ? { ...makeCommand(c.kind, c.frame), due: s.round + COMMAND_ROUNDS - 1 } : null;
  }
}
function redrawCommand(s, ctx, id) {
  const m = commandFor(s, id);
  if (!m || s.over || isOut(s, id) || s.redraws && s.redraws[id]) return false;
  const pool = ensureCommandPool(s, ctx);
  const c = drawCard(s, ctx);
  if (!c) return false;
  pool.push({ kind: m.kind, frame: m.frame });
  s.redraws = { ...s.redraws || {}, [id]: true };
  s.commands[id] = { ...makeCommand(c.kind, c.frame), due: m.due };
  return true;
}
function completeCommand(s, ctx, kind, who) {
  const m = commandFor(s, who, kind);
  if (!m) return;
  const paid = gainCommandGold(s, who, m.reward);
  m.done = true;
  log(s, { kind: "command", actor: who, card: kind, n: paid });
  if (isMadness(s)) s.says.broken = [...s.says.broken, { kind: m.kind, frame: m.frame, by: who }];
  else s.commandBroken = [...s.commandBroken || [], { kind: m.kind, frame: m.frame, by: who }];
}
function autoBreakCommand(s, ctx, who, kind) {
  if (!who || !commandFor(s, who, kind)) return false;
  completeCommand(s, ctx, kind, who);
  return true;
}
function maybeBreakCommand(s, ctx, who, kind, agents) {
  if (!who || isOut(s, who)) return false;
  const m = commandFor(s, who, kind);
  if (!m || !(agents || []).some((k) => k && meetsTier(k, m.frame))) return false;
  return autoBreakCommand(s, ctx, who, kind);
}
function commandSnap(s, id, kind) {
  const m = s.commands && s.commands[id];
  if (m && (!kind || m.kind === kind)) {
    return { kind: m.kind, frame: m.frame, who: id, due: m.due, failed: Boolean(m.failed), done: Boolean(m.done) };
  }
  return kind ? { kind, frame: "gold", who: id } : null;
}
function finishGame(s) {
  s.phase = "over";
  s.over = true;
  s.deadline = 0;
  s.scoreCards = Object.fromEntries(s.seats.map((id) => [id, scoreBreakdown(s, id)]));
  s.scores = Object.fromEntries(s.seats.map((id) => [id, s.scoreCards[id].total]));
  const pool = activeSeats(s).length ? activeSeats(s) : s.seats;
  s.winner = [...pool].sort((a, b) => s.scores[b] - s.scores[a] || s.gold[b] - s.gold[a])[0];
}
function commandsRoundEnd(s) {
  if (!s.commands) return false;
  const madness = isMadness(s);
  for (const id of s.seats) {
    const m = commandFor(s, id);
    if (!m || isOut(s, id) || s.round < m.due) continue;
    if (madness) {
      s.says.result = "lose";
      s.says.missed = { kind: m.kind, frame: m.frame };
      finishGame(s);
      cue(s, "says_lose");
      return true;
    }
    s.out = { ...s.out || {}, [id]: true };
    s.commands[id] = { ...m, failed: true };
    log(s, { kind: "out", actor: id, card: m.kind });
    cue(s, "player_out");
  }
  for (const id of s.seats) if (s.commands[id] && s.commands[id].done && !s.commands[id].failed) s.commands[id] = null;
  if (madness && !s.says.deck.length && s.seats.every((id) => !s.commands[id])) {
    s.says.result = "win";
    finishGame(s);
    cue(s, "says_win");
    return true;
  }
  if (!madness && s.seats.length > 1 && activeSeats(s).length <= 1) {
    finishGame(s);
    cue(s, "winner");
    return true;
  }
  return false;
}
function canChallengeEarly(s, id) {
  const ev = commandFor(s, id, "pyrrhic");
  return s.phase === "auction" && !s.prompt && !s.duel && !s.pendingPyrrhic && !isOut(s, id) && Boolean(ev) && !ev.done && !ev.failed && ev.tried !== s.round;
}
function challenge(s, ctx, id, target) {
  const ev = commandFor(s, id, "pyrrhic");
  if (!ev || s.prompt || s.duel || s.pendingPyrrhic) return false;
  if (target === id || !s.seats.includes(target) || isOut(s, target)) return false;
  if (s.phase === "auction") {
    if (!canChallengeEarly(s, id)) return false;
    payEvent(s, id, ev);
    s.pendingPyrrhic = { a: id, b: target };
    log(s, { kind: "challenge", actor: id, target });
    cue(s, "pyrrhic");
    return true;
  }
  if (s.phase !== "pyrrhic" || !canUseEvent(s, id, ev)) return false;
  if (!(s.hold[target] || []).length) return false;
  payEvent(s, id, ev);
  log(s, { kind: "challenge", actor: id, target });
  cue(s, "pyrrhic");
  return targetPlayer(s, ctx, { kind: "pyrrhic", actor: id, target });
}
function startDuel(s, ctx, eff) {
  const bet = Math.min(1, s.gold[eff.actor], s.gold[eff.target]);
  s.duel = { a: eff.actor, b: eff.target, bet };
  ask(s, ctx, { kind: "raise", to: eff.target, from: eff.actor, max: Math.max(bet, Math.min(5, s.gold[eff.actor], s.gold[eff.target])) });
}
function finishDuel(s, ctx) {
  const { a, b } = s.duel || {};
  if (!a || !b) {
    s.duel = null;
    return startCalling(s, ctx);
  }
  beginDice(s, ctx, { kind: "pyrrhic", after: "duel", rollers: [a, b] });
  return void 0;
}
function removeCard(s, id, key) {
  s.removed = [...s.removed, key];
  s.hold[id] = s.hold[id].filter((k) => k !== key);
  delete s.owner[key];
  if (partnersOf(s, key).length) clearMarriageFor(s, key);
}
function kickSeat(s, id) {
  if (!id || s.over || !s.seats.includes(id)) return false;
  if (s.seats.length <= 1) return false;
  if (s.prompt && (s.prompt.to === id || s.prompt.from === id || s.prompt.eff && s.prompt.eff.actor === id)) s.prompt = null;
  if (s.dice && Object.values(s.dice.sides || {}).some((side) => side.who === id)) {
    s.dice = null;
    s.heldMs = null;
    s.resultUntil = null;
    s.afterResult = null;
  }
  if (s.duel && (s.duel.a === id || s.duel.b === id)) s.duel = null;
  if (s.pendingPyrrhic && (s.pendingPyrrhic.a === id || s.pendingPyrrhic.b === id)) s.pendingPyrrhic = null;
  if (s.conquests)
    s.conquests = s.conquests.filter(
      (c) => c.attacker !== id && c.defender !== id && c.ally !== id && c.askAlly !== id && c.defAlly !== id && c.askDefAlly !== id
    );
  if (Array.isArray(s.hand[id])) s.deck.push(...s.hand[id]);
  for (const key of [...s.hold[id] || []]) removeCard(s, id, key);
  if (s.crown === id) {
    const rest = s.seats.filter((p) => p !== id);
    s.crown = rest[0] || null;
  }
  s.seats = s.seats.filter((p) => p !== id);
  delete s.gold[id];
  delete s.hand[id];
  delete s.city[id];
  delete s.hold[id];
  if (s.commands) delete s.commands[id];
  if (s.out) delete s.out[id];
  if (s.reserved) delete s.reserved[id];
  if (s.redraws) delete s.redraws[id];
  if (s.turn && s.turn.cards) {
    s.turn.cards = s.turn.cards.filter((k) => s.owner[k]);
    if (!s.turn.cards.length) s.turn = null;
  }
  log(s, { kind: "kick", actor: id });
  s.pendingKicks = [...s.pendingKicks || [], id];
  if (activeSeats(s).length <= 1) {
    finishGame(s);
    cue(s, "winner");
  }
  return true;
}
function ask(s, ctx, prompt) {
  s.prompt = { ...prompt, deadline: ctx.now + duration(ctx, PROMPT_S) };
  s.deadline = Math.max(s.deadline || 0, s.prompt.deadline + duration(ctx, 10));
}
var waitingOn = (s, id) => Boolean(s.prompt) && (s.prompt.from === id || s.prompt.eff && s.prompt.eff.actor === id);
var softWindow = (s) => s.phase === "call" && Boolean(s.turn);
function softReady(s, id) {
  if (!softWindow(s) || isOut(s, id)) return false;
  const hold = s.hold[id] || [];
  if (!hold.length) return false;
  const t = s.turn;
  return hold.every((k) => {
    const n = numberOf(k);
    return n == null || n < (s.calling || 0) || t && t.done[k];
  });
}
function canSoftReserve(s, id) {
  return softReady(s, id) && s.hold[id].includes("princess") && !s.reserved[id] && (s.unpicked || []).some((k) => !Object.values(s.reserved).includes(k));
}
function canSoftCommand(s, id, kind) {
  if (!softReady(s, id) || s.prompt) return false;
  return canUseEvent(s, id, commandFor(s, id, kind));
}
function softAction(s, ctx, id, msg) {
  if (!softReady(s, id)) return false;
  switch (msg.action) {
    case "reserve": {
      if (!canSoftReserve(s, id)) return false;
      if (!(s.unpicked || []).includes(msg.pick) || Object.values(s.reserved).includes(msg.pick)) return false;
      s.reserved[id] = msg.pick;
      log(s, { kind: "reserved", actor: id });
      return true;
    }
    case "marry": {
      const ev = commandFor(s, id, "marriage");
      if (!canSoftCommand(s, id, "marriage")) return false;
      const { mine, other } = msg;
      const open = (k) => s.owner[k] && s.revealed[k] && canAcceptSpouse(s, k);
      if (mine === other || !s.hold[id].includes(mine) || !open(mine) || !open(other) || !canFormMarriage(s, mine, other) || !canDatePair(s, mine, other)) return false;
      payEvent(s, id, ev);
      const otherOwner = ownerOf(s, other);
      if (otherOwner !== id) {
        ask(s, ctx, { kind: "date", to: otherOwner, from: id, mine, other });
        return true;
      }
      finishDate(s, ctx, id, mine, other);
      return true;
    }
    case "conquer": {
      const ev = commandFor(s, id, "conquest");
      if (!canSoftCommand(s, id, "conquest")) return false;
      const defender = s.seats.find((p) => p !== id && s.city[p].includes(msg.uid));
      const ally = msg.ally && msg.ally !== id && msg.ally !== defender && s.seats.includes(msg.ally) ? msg.ally : null;
      if (!defender || blocksDup(s, id, s.cards[msg.uid]) || !conquestValueMeetsFrame(valueOf(s, msg.uid), ev.frame)) return false;
      payEvent(s, id, ev);
      s.conquests = [
        ...s.conquests,
        {
          attacker: id,
          defender,
          uid: msg.uid,
          askAlly: ally,
          ally: null,
          offer: 0,
          askDefAlly: null,
          defAlly: null,
          defOffer: 0
        }
      ];
      log(s, { kind: "conquer", actor: id, target: defender, card: s.cards[msg.uid] });
      return true;
    }
    case "extravagance": {
      const ev = commandFor(s, id, "extravagance");
      if (!canSoftCommand(s, id, "extravagance")) return false;
      payEvent(s, id, ev);
      return resolveExtravagance(s, ctx, id, msg.gifts || {});
    }
    default:
      return false;
  }
}
function targetPlayer(s, ctx, eff) {
  const t = eff.target;
  const priestHolder = s.hold[t] && s.hold[t].includes("priest");
  if (t !== eff.actor && priestHolder && !s.priestUsed) {
    ask(s, ctx, { kind: "shield", to: t, eff });
    return true;
  }
  applyEffect(s, ctx, eff);
  return true;
}
function noteHit(s, target, entry) {
  if (!target || !entry || target === entry.actor) return;
  if (!s.hitNews) s.hitNews = {};
  const prev = s.hitNews[target] || [];
  const roles = entry.roles || (entry.role ? [entry.role] : (s.hold[entry.actor] || []).filter((k) => s.revealed[k]));
  s.hitNews[target] = [
    ...prev,
    {
      ...entry,
      roles,
      role: entry.role || roles[0] || null,
      // Seat letter on the city the district came from (victim).
      code: entry.code || letterOf(s, target),
      at: Date.now()
    }
  ].slice(-6);
}
function applyEffect(s, ctx, eff) {
  switch (eff.kind) {
    case "pyrrhic":
      return startDuel(s, ctx, eff);
    case "steal":
      s.turn.stealFrom[eff.card] = eff.target;
      return void 0;
    case "swap": {
      const mine = s.hand[eff.actor];
      s.hand[eff.actor] = s.hand[eff.target];
      s.hand[eff.target] = mine;
      if (madnessMode(s)) {
        if (!s.commands) s.commands = {};
        const myCommand = s.commands[eff.actor] || null;
        s.commands[eff.actor] = s.commands[eff.target] || null;
        s.commands[eff.target] = myCommand;
      }
      log(s, { kind: "swap", actor: eff.actor, target: eff.target });
      noteHit(s, eff.target, { kind: "swap", actor: eff.actor, role: "mage" });
      return void 0;
    }
    case "destroy":
      if (!s.city[eff.target].includes(eff.uid)) return void 0;
      maybeBreakConquestByDistrict(s, ctx, eff.actor, eff.uid);
      s.gold[eff.actor] -= eff.price;
      s.city[eff.target] = s.city[eff.target].filter((u) => u !== eff.uid);
      delete s.invest[eff.uid];
      const destroyedCard = s.cards[eff.uid];
      s.deck.push(eff.uid);
      cue(s, "destroyed");
      log(s, { kind: "destroyed", actor: eff.actor, target: eff.target, card: destroyedCard });
      noteHit(s, eff.target, { kind: "destroyed", actor: eff.actor, card: destroyedCard, role: "general" });
      return void 0;
    case "buy":
      if (!s.city[eff.target].includes(eff.uid) || s.gold[eff.actor] < eff.price) return void 0;
      maybeBreakConquestByDistrict(s, ctx, eff.actor, eff.uid);
      s.gold[eff.actor] -= eff.price;
      gainGold(s, eff.target, eff.price);
      const boughtCard = s.cards[eff.uid];
      moveDistrict(s, eff.target, eff.actor, eff.uid);
      log(s, { kind: "bought", actor: eff.actor, target: eff.target, card: boughtCard });
      noteHit(s, eff.target, { kind: "bought", actor: eff.actor, card: boughtCard, role: "official" });
      return void 0;
    case "conquest":
      return resolveConquest(s, ctx, eff);
    default:
      return void 0;
  }
}
function moveDistrict(s, from, to, uid) {
  s.city[from] = s.city[from].filter((u) => u !== uid);
  s.city[to] = [...s.city[to], uid];
  checkGoal(s, to);
}
function answer(s, ctx, id, msg) {
  const p = s.prompt;
  if (!p || p.to !== id) return false;
  s.prompt = null;
  switch (p.kind) {
    case "shield":
      if (msg.yes) {
        s.priestUsed = true;
        s.revealed.priest = true;
        cue(s, "shield");
        log(s, { kind: "shield", actor: id, target: p.eff.actor });
        if (p.eff.kind === "pyrrhic") return startCalling(s, ctx) || true;
        if (p.eff.kind === "conquest") return nextConquest(s, ctx) || true;
        return true;
      }
      applyEffect(s, ctx, p.eff);
      return true;
    case "raise": {
      if (!s.duel) return startCalling(s, ctx) || true;
      if (msg.yes === false) {
        const cost = pyrrhicRefuseCost(s, p.from || s.duel.a);
        if ((s.gold[id] || 0) < cost) return false;
        s.gold[id] -= cost;
        const issuer = p.from || s.duel.a;
        const paid = issuer ? gainCommandGold(s, issuer, cost) : 0;
        log(s, { kind: "duel_refused", actor: id, target: issuer, n: paid || cost });
        s.duel = null;
        return startCalling(s, ctx) || true;
      }
      const bet = Math.max(s.duel.bet || 1, Math.min(p.max || 1, Math.floor(Number(msg.bet) || 0)));
      s.duel.bet = bet;
      ask(s, ctx, { kind: "champion", to: s.duel.a });
      return true;
    }
    case "champion": {
      if (!s.duel) return startCalling(s, ctx) || true;
      const hold = s.hold[id] || [];
      const key = hold.includes(msg.card) ? msg.card : hold[0];
      if (!key) {
        s.duel = null;
        return startCalling(s, ctx) || true;
      }
      if (id === s.duel.a) {
        s.duel.champA = key;
        ask(s, ctx, { kind: "champion", to: s.duel.b });
        return true;
      }
      s.duel.champB = key;
      finishDuel(s, ctx);
      return true;
    }
    case "date": {
      if (!msg.yes) {
        const cost = marriageRefuseCost(s, p.from);
        const paid = Math.min(cost, Math.max(0, s.gold[p.from] || 0));
        if (paid > 0) {
          s.gold[p.from] -= paid;
          const got = gainCommandGold(s, id, paid);
          log(s, { kind: "date_refused", actor: id, target: p.from, n: got });
        }
      }
      finishDate(s, ctx, p.from, p.mine, p.other);
      return true;
    }
    case "ally": {
      const c = s.conquests[p.index];
      if (!c) return nextConquest(s, ctx) || true;
      const side = p.side === "defend" ? "defend" : "attack";
      const fee = Math.max(0, Math.min(5, Math.floor(Number(msg.fee != null ? msg.fee : msg.n) || 0)));
      const payer = side === "defend" ? c.defender : c.attacker;
      if (fee > 0 && (s.gold[payer] || 0) >= fee) {
        s.gold[payer] -= fee;
        const got = gainCommandGold(s, id, fee);
        if (side === "defend") {
          c.defAlly = id;
          c.defOffer = fee;
        } else {
          c.ally = id;
          c.offer = fee;
        }
        log(s, { kind: "ally_hire", actor: id, target: payer, n: got });
      }
      if (side === "defend") c.defAllyResolved = true;
      else c.allyResolved = true;
      advanceConquestSetup(s, ctx, p.index);
      return true;
    }
    case "defAllyPick": {
      const c = s.conquests[p.index];
      if (!c) return nextConquest(s, ctx) || true;
      const ally = msg.ally && msg.ally !== c.defender && msg.ally !== c.attacker && s.seats.includes(msg.ally) ? msg.ally : null;
      c.defAllyPickDone = true;
      c.askDefAlly = ally;
      if (!ally) c.defAllyResolved = true;
      advanceConquestSetup(s, ctx, p.index);
      return true;
    }
    default:
      return false;
  }
}
function promptTimeout(s, ctx) {
  const p = s.prompt;
  const def = {
    shield: { yes: false },
    raise: { bet: 0 },
    champion: { card: null },
    date: { yes: false },
    ally: { fee: 0 },
    defAllyPick: { ally: null }
  }[p.kind] || {};
  return answer(s, ctx, p.to, def);
}
function startCalling(s, ctx) {
  s.phase = "call";
  s.calling = -1;
  return callNext(s, ctx);
}
var cardsWithNumber = (s, num) => crownOrder(s).flatMap((id) => s.hold[id].filter((k) => numberOf(k) === num));
function callNext(s, ctx) {
  let num = s.calling + 1;
  while (num <= MAX_NUMBER && !cardsWithNumber(s, num).length) num += 1;
  if (num > MAX_NUMBER) return startConquests(s, ctx);
  s.calling = num;
  const cards = cardsWithNumber(s, num);
  s.turn = { num, cards, step: {}, built: {}, uses: {}, drawn: {}, done: {}, again: {}, smithy: {}, lab: {}, dated: {}, stealFrom: {} };
  cue(s, `call_${num}`);
  for (const key of cards) {
    s.revealed[key] = true;
    const id = ownerOf(s, key);
    if (s.hold[id].includes("weaver")) s.revealed.weaver = true;
    if (s.silenced.includes(num)) {
      s.turn.done[key] = true;
      log(s, { kind: "silenced", actor: id, card: key });
      const bandits = ["banditA", "banditB"];
      const boss = ownerOf(s, "banditA");
      if (boss && bandits.every((b) => ownerOf(s, b) === boss) && boss !== id && s.gold[id] > 0) {
        s.gold[id] -= 1;
        gainGold(s, boss, 1);
      }
      continue;
    }
    startTurn(s, ctx, key);
  }
  if (cards.every((k) => s.turn.done[k])) {
    cue(s, "silenced");
    s.turn.pause = true;
    s.deadline = ctx.now + duration(ctx, CALL_PAUSE_S);
    return void 0;
  }
  s.deadline = ctx.now + duration(ctx, s.st.turnS);
  const t = s.turn;
  for (const key of cards) {
    if (s.turn !== t || s.over) break;
    if (!t.done[key]) runPlan(s, ctx, key);
  }
  return void 0;
}
var PLAN_MAX_BUILDS = 4;
function setPlan(s, id, raw) {
  if (!s.st || s.over || !s.seats.includes(id) || isOut(s, id)) return false;
  s.plans = s.plans || {};
  if (raw == null || raw === false) {
    delete s.plans[id];
    return true;
  }
  if (typeof raw !== "object") return false;
  const income = raw.income === "gold" || raw.income === "cards" ? raw.income : null;
  const builds = [...new Set(Array.isArray(raw.builds) ? raw.builds : [])].filter((u) => s.hand[id].includes(u)).slice(0, PLAN_MAX_BUILDS);
  s.plans[id] = { income, builds, end: Boolean(raw.end), round: s.round };
  return true;
}
var planOf = (s, id) => s.plans && s.plans[id] && s.plans[id].round === s.round ? s.plans[id] : null;
function runPlan(s, ctx, key) {
  const id = ownerOf(s, key);
  const plan = planOf(s, id);
  if (!plan || !acting(s, id, key)) return;
  delete s.plans[id];
  const t = s.turn;
  if (plan.income && t.step[key] === "income") {
    turnAction(s, ctx, id, { action: plan.income, card: key });
    if (s.turn === t && t.step[key] === "keep") {
      const drawn = t.drawn[key] || [];
      const want = drawn.find((u) => plan.builds.includes(u));
      const best = want || [...drawn].sort((a, b) => cardOf(s, b).cost - cardOf(s, a).cost)[0];
      if (best) turnAction(s, ctx, id, { action: "keep", uid: best, card: key });
    }
  }
  if (s.turn !== t || t.step[key] !== "main") return;
  log(s, { kind: "planned", actor: id, card: key });
  for (const uid of plan.builds) {
    if (s.turn !== t || s.over) return;
    if (canBuild(s, id, key, uid)) turnAction(s, ctx, id, { action: "build", uid, card: key });
  }
  if (plan.end && s.turn === t && acting(s, id, key) && !waitingOn(s, id)) turnAction(s, ctx, id, { action: "end", card: key });
}
var times = (s, id) => s.hold[id].includes("weaver") ? 2 : 1;
var typeCount = (s, id, type) => s.city[id].filter((u) => cardOf(s, u).type === type || s.cards[u] === "school-of-magic").length;
var nobleChars = (s, id) => s.hold[id].filter((k) => NOBLE_CHARS.includes(k)).length;
function startTurn(s, ctx, key) {
  const id = ownerOf(s, key);
  const x = times(s, id);
  resetTurnGains(s);
  s.turn.step[key] = "income";
  s.turn.uses[key] = 0;
  const thief = s.robbed[numberOf(key)];
  if (thief && thief !== id && s.gold[id] > 0) {
    const taken = s.gold[id];
    gainGold(s, thief, taken);
    s.gold[id] = 0;
    log(s, { kind: "robbed", actor: thief, target: id, n: taken });
    cue(s, "robbed");
    noteHit(s, id, { kind: "robbed", actor: thief, n: taken, role: "thief" });
    applyRobinHood(s, ctx, thief, id, taken);
  }
  const base = key.startsWith("citizen") ? "citizen" : key;
  switch (base) {
    case "citizen":
      gainGold(s, id, x);
      break;
    case "king":
      if (s.crown !== id) cue(s, "crown_moves");
      s.crown = id;
      gainGold(s, id, x * typeCount(s, id, "noble"));
      break;
    case "princess":
      gainGold(s, id, x * s.hold[id].length);
      break;
    case "official":
      if (nobleChars(s, id)) gainGold(s, id, x);
      for (const p of neighbours(s, id)) if (nobleChars(s, p)) gainGold(s, p, x);
      break;
    case "merchant":
      gainGold(
        s,
        id,
        x * (1 + [id, ...neighbours(s, id)].reduce((n, p) => n + nobleChars(s, p), 0) + typeCount(s, id, "trade"))
      );
      break;
    case "priest":
      gainGold(s, id, x * typeCount(s, id, "religious"));
      break;
    case "general":
      gainGold(s, id, x * typeCount(s, id, "military"));
      break;
    case "scholar":
      gainGold(
        s,
        id,
        s.city[id].reduce((n, u) => n + (s.invest[u] || 0), 0)
      );
      break;
    case "builder":
      s.hand[id].push(...draw(s, 2 * x));
      break;
    default:
  }
}
function draw(s, k) {
  return s.deck.splice(0, k);
}
var buildLimit = (key) => key === "builder" ? 2 : 1;
function acting(s, id, key) {
  return s.phase === "call" && s.turn && s.turn.cards.includes(key) && ownerOf(s, key) === id && !s.turn.done[key];
}
function canBuild(s, id, key, uid) {
  const card = cardOf(s, uid);
  if (!card || !acting(s, id, key) || s.turn.step[key] !== "main" || !s.hand[id].includes(uid)) return false;
  if ((s.turn.built[key] || 0) >= buildLimit(key)) return false;
  return s.gold[id] >= card.cost && !blocksDup(s, id, card.key);
}
var usesLeft = (s, id, key) => times(s, id) - (s.turn.uses[key] || 0);
function nameableNumbers(s, key) {
  const from = key === "thief" ? 4 : 2;
  return Array.from({ length: MAX_NUMBER - from + 1 }, (_, i) => from + i).filter((n) => !s.silenced.includes(n) && n > s.calling);
}
function hiddenPlayers(s, id) {
  return s.seats.filter((p) => p !== id && s.hold[p].some((k) => !s.revealed[k]));
}
function generalTargets(s, id) {
  return s.seats.filter((o) => o !== id && s.city[o].length < s.st.goal).flatMap((o) => s.city[o].filter((u) => s.cards[u] !== "keep").map((u) => ({ owner: o, uid: u, price: Math.max(0, valueOf(s, u) - 1) }))).filter((t) => t.price <= s.gold[id]);
}
function officialTargets(s, id) {
  return s.seats.filter((o) => o !== id).flatMap((o) => s.city[o].map((u) => ({ owner: o, uid: u, price: valueOf(s, u) + 1 }))).filter((t) => t.price <= s.gold[id] && !blocksDup(s, id, s.cards[t.uid]));
}
function checkGoal(s, id) {
  if (s.city[id].length >= s.st.goal) {
    if (!s.firstDone) s.firstDone = id;
    if (!s.lastRound) {
      s.lastRound = true;
      cue(s, "last_round");
    }
  }
}
function turnAction(s, ctx, id, msg) {
  const key = msg.card;
  const onTurn = key && acting(s, id, key);
  if (!onTurn) return softAction(s, ctx, id, msg);
  if (s.dice && diceHasPlayer(s.dice, id)) return false;
  if (waitingOn(s, id) && (msg.action === "marry" || msg.action === "conquer" || msg.action === "challenge")) return false;
  const t = s.turn;
  const step = t.step[key];
  const ability = (fn) => {
    if (step !== "main" || usesLeft(s, id, key) < 1) return false;
    const ok = fn();
    if (ok) t.uses[key] = (t.uses[key] || 0) + 1;
    return ok;
  };
  switch (msg.action) {
    case "gold":
      if (step !== "income") return false;
      gainGold(s, id, 2);
      t.step[key] = "main";
      return true;
    case "cards": {
      if (step !== "income") return false;
      const cards = draw(s, 2);
      if (has(s, id, "library") || cards.length < 2) {
        s.hand[id].push(...cards);
        t.step[key] = "main";
      } else {
        t.drawn[key] = cards;
        t.step[key] = "keep";
      }
      return true;
    }
    case "keep": {
      const drawn = t.drawn[key] || [];
      if (step !== "keep" || !drawn.includes(msg.uid)) return false;
      s.hand[id].push(msg.uid);
      s.deck.push(...drawn.filter((u) => u !== msg.uid));
      t.drawn[key] = null;
      t.step[key] = "main";
      return true;
    }
    case "build": {
      if (!canBuild(s, id, key, msg.uid)) return false;
      const card = cardOf(s, msg.uid);
      s.gold[id] -= card.cost;
      s.hand[id] = s.hand[id].filter((u) => u !== msg.uid);
      s.city[id].push(msg.uid);
      t.built[key] = (t.built[key] || 0) + 1;
      log(s, { kind: "built", actor: id, card: card.key });
      cue(s, `build_${card.type}`);
      checkGoal(s, id);
      return true;
    }
    case "silence":
      return ability(() => {
        if (!["banditA", "banditB"].includes(key) || !nameableNumbers(s, key).includes(msg.number)) return false;
        s.silenced = [...s.silenced, msg.number];
        log(s, { kind: "named", actor: id, number: msg.number, verb: "silence" });
        const bothBandits = ["banditA", "banditB"].every((b) => ownerOf(s, b) === id);
        const pyrrhic = bothBandits && commandFor(s, id, "pyrrhic");
        if (pyrrhic && maxTierForNumber(msg.number) >= TIER[pyrrhic.frame]) {
          autoBreakCommand(s, ctx, id, "pyrrhic");
        }
        return true;
      });
    case "rob":
      return ability(() => {
        if (key !== "thief" || !nameableNumbers(s, key).includes(msg.number) || s.robbed[msg.number]) return false;
        s.robbed[msg.number] = id;
        log(s, { kind: "named", actor: id, number: msg.number, verb: "rob" });
        return true;
      });
    case "guess":
      return ability(() => {
        if (key !== "fighter" || !hiddenPlayers(s, id).includes(msg.target) || !charOf(msg.guess)) return false;
        const right = s.hold[msg.target].includes(msg.guess) && !s.revealed[msg.guess];
        log(s, { kind: "guess", actor: id, target: msg.target, card: msg.guess, right });
        if (right && s.city[msg.target].length) targetPlayer(s, ctx, { kind: "steal", actor: id, target: msg.target, card: key });
        if (right) autoBreakCommand(s, ctx, id, "pyrrhic");
        return true;
      });
    case "steal": {
      const from = t.stealFrom[key];
      if (!from || !s.city[from].includes(msg.uid) || blocksDup(s, id, s.cards[msg.uid])) return false;
      delete t.stealFrom[key];
      const stoleCard = s.cards[msg.uid];
      moveDistrict(s, from, id, msg.uid);
      log(s, { kind: "stole", actor: id, target: from, card: stoleCard });
      noteHit(s, from, { kind: "stole", actor: id, card: stoleCard, role: key });
      return true;
    }
    case "swapHand":
      return ability(() => {
        if (key !== "mage" || !s.seats.includes(msg.target) || msg.target === id) return false;
        return targetPlayer(s, ctx, { kind: "swap", actor: id, target: msg.target });
      });
    case "redraw":
      return ability(() => {
        const out = (msg.uids || []).filter((u) => s.hand[id].includes(u));
        if (key !== "mage" || !out.length) return false;
        s.hand[id] = s.hand[id].filter((u) => !out.includes(u));
        s.deck.push(...out);
        s.hand[id].push(...draw(s, out.length + 1));
        return true;
      });
    case "reserve":
      return ability(() => {
        if (key !== "princess" || !(s.unpicked || []).includes(msg.pick) || Object.values(s.reserved).includes(msg.pick)) return false;
        s.reserved[id] = msg.pick;
        log(s, { kind: "reserved", actor: id });
        return true;
      });
    case "buy":
      return ability(() => {
        const tg = key === "official" && officialTargets(s, id).find((x) => x.uid === msg.uid);
        return tg ? targetPlayer(s, ctx, { kind: "buy", actor: id, target: tg.owner, uid: tg.uid, price: tg.price }) : false;
      });
    case "destroy":
      return ability(() => {
        const tg = key === "general" && generalTargets(s, id).find((x) => x.uid === msg.uid);
        return tg ? targetPlayer(s, ctx, { kind: "destroy", actor: id, target: tg.owner, uid: tg.uid, price: tg.price }) : false;
      });
    case "invest":
      return ability(() => {
        const n = Math.floor(Number(msg.n) || 0);
        if (key !== "scholar" || !s.city[id].includes(msg.uid) || n < 1 || n > 2 || s.gold[id] < n) return false;
        s.gold[id] -= n;
        s.invest[msg.uid] = (s.invest[msg.uid] || 0) + n;
        return true;
      });
    case "gamble":
      return ability(() => {
        if (key !== "lucky" || s.gold[id] < 1 || s.dice) return false;
        s.gold[id] -= 1;
        beginDice(s, ctx, {
          kind: "lucky",
          after: "gamble",
          rollers: [id],
          meta: { gambler: id, twins: (s.hold[id] || []).includes("twins") && !madnessMode(s) }
        });
        return true;
      });
    case "smithy":
      if (step !== "main" || t.smithy[key] || !has(s, id, "smithy") || s.gold[id] < 2) return false;
      t.smithy[key] = true;
      s.gold[id] -= 2;
      s.hand[id].push(...draw(s, 3));
      return true;
    case "lab":
      if (step !== "main" || t.lab[key] || !has(s, id, "laboratory") || !s.hand[id].includes(msg.uid)) return false;
      t.lab[key] = true;
      s.hand[id] = s.hand[id].filter((u) => u !== msg.uid);
      s.deck.push(msg.uid);
      gainGold(s, id, 2);
      return true;
    case "marry": {
      const ev = commandFor(s, id, "marriage");
      if (step !== "main" || t.dated[key] || !canUseEvent(s, id, ev) || s.prompt) return false;
      const { mine, other } = msg;
      const open = (k) => s.owner[k] && s.revealed[k] && canAcceptSpouse(s, k);
      if (mine === other || !s.hold[id].includes(mine) || !open(mine) || !open(other) || !canFormMarriage(s, mine, other) || !canDatePair(s, mine, other)) return false;
      payEvent(s, id, ev);
      t.dated[key] = true;
      const otherOwner = ownerOf(s, other);
      if (otherOwner !== id) {
        ask(s, ctx, { kind: "date", to: otherOwner, from: id, mine, other });
        return true;
      }
      finishDate(s, ctx, id, mine, other);
      return true;
    }
    case "conquer": {
      const ev = commandFor(s, id, "conquest");
      if (step !== "main" || !canUseEvent(s, id, ev)) return false;
      const defender = s.seats.find((p) => p !== id && s.city[p].includes(msg.uid));
      const ally = msg.ally && msg.ally !== id && msg.ally !== defender && s.seats.includes(msg.ally) ? msg.ally : null;
      if (!defender || blocksDup(s, id, s.cards[msg.uid]) || !conquestValueMeetsFrame(valueOf(s, msg.uid), ev.frame)) return false;
      payEvent(s, id, ev);
      s.conquests = [
        ...s.conquests,
        {
          attacker: id,
          defender,
          uid: msg.uid,
          askAlly: ally,
          ally: null,
          offer: 0,
          askDefAlly: null,
          defAlly: null,
          defOffer: 0
        }
      ];
      log(s, { kind: "conquer", actor: id, target: defender, card: s.cards[msg.uid] });
      return true;
    }
    case "extravagance": {
      const ev = commandFor(s, id, "extravagance");
      if (step !== "main" || !canUseEvent(s, id, ev)) return false;
      payEvent(s, id, ev);
      return resolveExtravagance(s, ctx, id, msg.gifts || {});
    }
    case "end": {
      if (step === "income" || step === "keep") return false;
      if (key === "twins" && !t.again[key]) {
        t.again[key] = true;
        t.step[key] = "income";
        t.built[key] = 0;
        t.uses[key] = 0;
        t.smithy[key] = false;
        t.lab[key] = false;
        t.dated[key] = false;
        cue(s, "twins_again");
        return true;
      }
      t.done[key] = true;
      if (t.cards.every((k) => t.done[k])) callNext(s, ctx);
      return true;
    }
    default:
      return false;
  }
}
function finishDate(s, ctx, id, mine, other) {
  const otherOwner = ownerOf(s, other);
  if (!otherOwner || !s.owner[mine]) return;
  beginDice(s, ctx, {
    kind: "marriage",
    after: "marriage",
    rollers: [id, otherOwner],
    meta: { suitor: id, mine, other, otherOwner }
  });
}
function startConquests(s, ctx) {
  s.turn = null;
  s.phase = "conquest";
  s.conquestAt = -1;
  return nextConquest(s, ctx);
}
function nextConquest(s, ctx) {
  s.conquestAt += 1;
  const c = s.conquests[s.conquestAt];
  if (!c) return endRound(s, ctx);
  if (!s.city[c.defender].includes(c.uid)) return nextConquest(s, ctx);
  s.deadline = ctx.now + duration(ctx, PROMPT_S * 2);
  return advanceConquestSetup(s, ctx, s.conquestAt);
}
function advanceConquestSetup(s, ctx, index) {
  const c = s.conquests[index];
  if (!c) return nextConquest(s, ctx);
  if (c.askAlly && !c.allyResolved) {
    ask(s, ctx, { kind: "ally", to: c.askAlly, from: c.attacker, index, side: "attack" });
    return void 0;
  }
  if (!c.defAllyPickDone) {
    const options = s.seats.filter((x) => x !== c.defender && x !== c.attacker);
    if (!options.length) {
      c.defAllyPickDone = true;
      c.defAllyResolved = true;
    } else {
      ask(s, ctx, { kind: "defAllyPick", to: c.defender, from: c.attacker, index });
      return void 0;
    }
  }
  if (c.askDefAlly && !c.defAllyResolved) {
    ask(s, ctx, { kind: "ally", to: c.askDefAlly, from: c.defender, index, side: "defend" });
    return void 0;
  }
  return targetPlayer(s, ctx, { kind: "conquest", actor: c.attacker, target: c.defender, index });
}
var combatOf = (s, id) => id ? s.hold[id].reduce((n, k) => n + statOf(k, "combat"), 0) : 0;
function resolveConquest(s, ctx, eff) {
  const c = s.conquests[eff.index];
  if (!c || !c.attacker || !c.defender) return nextConquest(s, ctx);
  beginDice(s, ctx, {
    kind: "conquest",
    after: "conquest",
    rollers: [c.attacker, c.defender],
    meta: { index: eff.index }
  });
  return void 0;
}
function score(s, id) {
  return scoreBreakdown(s, id).total;
}
function scoreBreakdown(s, id) {
  const city = s.city[id].map((u) => cardOf(s, u));
  const buildings = s.city[id].map((u) => {
    const d = cardOf(s, u);
    return { uid: u, key: d.key, pts: valueOf(s, u), en: d.en, zh: d.zh, es: d.es };
  });
  const districts = buildings.reduce((n, b) => n + b.pts, 0);
  const lines = [{ id: "districts", pts: districts, en: "Districts", zh: "\u533A\u57DF", es: "Distritos" }];
  const effects = [];
  const types = new Set(city.map((c) => c.type));
  const missing = ["noble", "religious", "trade", "military", "unique"].filter((t) => !types.has(t)).length;
  const haunted = city.some((c) => c.key === "haunted-quarter") && city.length > 1;
  if (missing === 0 || haunted && missing <= 1) {
    lines.push({ id: "types", pts: 3, en: "All five types", zh: "\u4E94\u79CD\u7C7B\u578B\u9F50\u5168", es: "Los cinco tipos" });
    if (haunted && missing === 1) {
      effects.push({
        en: "Haunted Quarter filled a missing type.",
        zh: "\u9B3C\u8857\u8865\u9F50\u4E86\u7F3A\u5931\u7684\u7C7B\u578B\u3002",
        es: "El Barrio Encantado cubri\xF3 un tipo que faltaba."
      });
    }
  }
  if (s.firstDone === id) {
    lines.push({ id: "first", pts: 4, en: "First to finish", zh: "\u6700\u5148\u5B8C\u6210", es: "Primero en terminar" });
    effects.push({
      en: "First city to reach the goal.",
      zh: "\u6700\u5148\u8FBE\u5230\u76EE\u6807\u57CE\u533A\u6570\u3002",
      es: "Primera ciudad en llegar a la meta."
    });
  } else if (city.length >= s.st.goal) {
    lines.push({ id: "finish", pts: 2, en: "Finished city", zh: "\u5B8C\u6210\u57CE\u533A", es: "Ciudad terminada" });
  }
  if (has(s, id, "dragon-gate")) {
    lines.push({ id: "dragon-gate", pts: 2, en: "Dragon Gate", zh: "\u9F99\u95E8", es: "Puerta del Drag\xF3n" });
    effects.push({ en: "Dragon Gate: +2.", zh: "\u9F99\u95E8\uFF1A+2\u3002", es: "Puerta del Drag\xF3n: +2." });
  }
  if (has(s, id, "map-room")) {
    const n = s.hand[id].length;
    lines.push({
      id: "map-room",
      pts: n,
      en: `Map Room (${n} in hand)`,
      zh: `\u5730\u56FE\u5BA4\uFF08\u624B\u724C ${n}\uFF09`,
      es: `Sala de mapas (${n} en mano)`
    });
    effects.push({
      en: `Map Room scored ${n} from cards in hand.`,
      zh: `\u5730\u56FE\u5BA4\u6309\u624B\u724C\u8BA1 ${n} \u5206\u3002`,
      es: `La sala de mapas sum\xF3 ${n} por cartas en mano.`
    });
  }
  if (has(s, id, "imperial-treasury")) {
    const n = s.gold[id];
    lines.push({
      id: "imperial-treasury",
      pts: n,
      en: `Imperial Treasury (${n} gold)`,
      zh: `\u5E1D\u56FD\u91D1\u5E93\uFF08${n} \u91D1\u5E01\uFF09`,
      es: `Tesoro imperial (${n} monedas)`
    });
    effects.push({
      en: `Imperial Treasury scored leftover gold (${n}).`,
      zh: `\u5E1D\u56FD\u91D1\u5E93\u6309\u5269\u4F59\u91D1\u5E01\u8BA1 ${n} \u5206\u3002`,
      es: `El tesoro imperial sum\xF3 el oro sobrante (${n}).`
    });
  }
  if (has(s, id, "statue") && s.crown === id) {
    lines.push({ id: "statue", pts: 5, en: "Statue (crown)", zh: "\u96D5\u50CF\uFF08\u6301\u6709\u738B\u51A0\uFF09", es: "Estatua (corona)" });
    effects.push({
      en: "Statue: +5 while holding the crown.",
      zh: "\u96D5\u50CF\uFF1A\u6301\u6709\u738B\u51A0\u65F6 +5\u3002",
      es: "Estatua: +5 si tienes la corona."
    });
  }
  if (isOut(s, id)) {
    effects.push({
      en: "Executed: command timed out.",
      zh: "\u5DF2\u5904\u51B3\uFF1A\u6555\u4EE4\u8D85\u65F6\u3002",
      es: "Ejecutado: el mandato se agot\xF3."
    });
  }
  const couples = (s.hold[id] || []).flatMap((k) => {
    const ps = partnersOf(s, k);
    return ps.length ? [`${charOf(k).en}\u2665${ps.map((p) => charOf(p).en).join("&")}`] : [];
  });
  const couplesZh = (s.hold[id] || []).flatMap((k) => {
    const ps = partnersOf(s, k);
    return ps.length ? [`${charOf(k).zh}\u2665${ps.map((p) => charOf(p).zh).join("\u3001")}`] : [];
  });
  const couplesEs = (s.hold[id] || []).flatMap((k) => {
    const ps = partnersOf(s, k);
    return ps.length ? [`${charOf(k).es || charOf(k).en}\u2665${ps.map((p) => charOf(p).es || charOf(p).en).join("&")}`] : [];
  });
  if (couples.length) {
    effects.push({
      en: `Couple: ${couples.join(", ")}.`,
      zh: `\u4E00\u5BF9\uFF1A${couplesZh.join("\uFF1B")}\u3002`,
      es: `Pareja: ${couplesEs.join(", ")}.`
    });
  }
  if (s.crown === id) {
    effects.push({
      en: "Held the crown at the end.",
      zh: "\u7EC8\u5C40\u6301\u6709\u738B\u51A0\u3002",
      es: "Ten\xEDa la corona al final."
    });
  }
  const total = lines.reduce((n, row) => n + row.pts, 0);
  return { total, lines, effects, buildings };
}
function endRound(s, ctx) {
  s.turn = null;
  payPractice(s);
  if (commandsRoundEnd(s)) return void 0;
  if (isMadness(s)) return startRound(s, ctx);
  if (s.lastRound) {
    finishGame(s);
    cue(s, "winner", { letter: letterOf(s, s.winner) });
    return void 0;
  }
  return startRound(s, ctx);
}
function timeout(s, ctx) {
  if (!s.st) return false;
  if (s.resultUntil) {
    if (ctx.now < s.resultUntil) return false;
    finishResultShow(s, ctx);
    return true;
  }
  if (s.dice) {
    if (!s.dice.revealed) {
      if (ctx.now < s.dice.deadline) return false;
      return forceLaunchRemaining(s, ctx);
    }
    {
      const fortune = Object.values(s.dice.sides || {}).some((side) => side.fortune && side.fortune.faces);
      if (ctx.now < (s.dice.revealAt || 0) + (fortune ? 1700 : 1200)) return false;
    }
    applyDiceOutcome(s, ctx);
    return true;
  }
  if (s.prompt) {
    if (ctx.now < s.prompt.deadline) return false;
    const done = promptTimeout(s, ctx);
    if (s.phase === "call") s.deadline = Math.max(s.deadline, ctx.now + duration(ctx, 15));
    return done;
  }
  if (s.phase === "draft") {
    for (const id of [...s.draft.wave]) {
      while (s.phase === "draft" && s.draft.wave.includes(id) && picksLeft(s, id) > 0) {
        const options = s.draft.available.filter((k) => canPick(s, id, k));
        if (!options.length) {
          s.draft.picked[id] = s.st.picks;
          if (s.draft.wave.every((w) => s.draft.picked[w] >= s.st.picks)) nextWave(s, ctx);
          break;
        }
        draftPick(s, ctx, id, options[Math.floor(ctx.rng() * options.length)]);
      }
    }
    return true;
  }
  if (s.phase === "auction") {
    resolveAuction(s, ctx);
    return true;
  }
  if (s.phase === "pyrrhic") {
    startCalling(s, ctx);
    return true;
  }
  if (s.phase === "conquest") {
    nextConquest(s, ctx);
    return true;
  }
  if (s.phase === "call" && s.turn) {
    if (s.turn.pause) {
      callNext(s, ctx);
      return true;
    }
    for (const key of s.turn.cards) {
      if (s.turn.done[key]) continue;
      const id = ownerOf(s, key);
      if (s.turn.step[key] === "income") gainGold(s, id, 2);
      if (s.turn.step[key] === "keep") {
        const drawn = s.turn.drawn[key] || [];
        if (drawn.length) {
          s.hand[id].push(drawn[0]);
          s.deck.push(...drawn.slice(1));
        }
      }
      s.turn.done[key] = true;
    }
    callNext(s, ctx);
    return true;
  }
  return false;
}

// ../../../../../../Users/nenewang/Documents/GIT/learn-programming/src/components/party/games/sultan/bot.js
var pick2 = (list, rng) => list[Math.floor(rng() * list.length)];
var costOf = (s, uid) => DISTRICT[s.cards[uid]].cost;
function answerPrompt(s, id, rng) {
  const p = s.prompt;
  switch (p.kind) {
    case "shield":
      return { action: "answer", yes: rng() < 0.6 };
    case "raise": {
      const cost = pyrrhicRefuseCost(s, p.from || s.duel && s.duel.a);
      return rng() < 0.15 && (s.gold[id] || 0) >= cost ? { action: "answer", yes: false } : { action: "answer", bet: 1 };
    }
    case "champion": {
      const best = [...s.hold[id]].sort((a, b) => statOf(b, "combat") - statOf(a, "combat"))[0];
      return { action: "answer", card: best };
    }
    case "ally": {
      const c = s.conquests && s.conquests[p.index];
      const payer = c ? p.side === "defend" ? c.defender : c.attacker : null;
      const purse = payer != null ? s.gold[payer] || 0 : 0;
      if (purse < 1 || rng() < 0.2) return { action: "answer", fee: 0 };
      return { action: "answer", fee: Math.min(purse, 1 + Math.floor(rng() * 2)) };
    }
    case "defAllyPick": {
      const c = s.conquests && s.conquests[p.index];
      const options = s.seats.filter((x) => c && x !== id && x !== c.attacker);
      if (!options.length || rng() < 0.45) return { action: "answer", ally: null };
      return { action: "answer", ally: pick2(options, rng) };
    }
    default:
      return { action: "answer", yes: true };
  }
}
function botMove(s, id, rng) {
  if (s.over) return null;
  if (s.dice && diceHasPlayer(s.dice, id)) {
    if (!s.dice.revealed && Object.values(s.dice.sides).some((side) => side.who === id && !side.launched)) {
      return { action: "launchDice" };
    }
    return null;
  }
  if (s.prompt) {
    if (s.prompt.to === id) return answerPrompt(s, id, rng);
    if (waitingOn(s, id)) {
      const stuck = s.phase === "call" && s.turn && s.turn.cards.find((k) => acting(s, id, k));
      if (stuck) return { action: "end", card: stuck };
      return null;
    }
  }
  const mine = commandFor(s, id);
  if (mine && !(s.redraws && s.redraws[id]) && s.round >= mine.due - 1 && s.hold[id].length && !s.hold[id].some((k) => meetsTier(k, mine.frame))) return { action: "redraw" };
  if (s.phase === "auction") {
    const qs = s.auction.quiz[id] || [];
    const i = qs.findIndex((q) => !q.state);
    if (i >= 0) return { action: "quiz", index: i, value: rng() < 0.8 ? qs[i].a : `${qs[i].a}1` };
    if (hasBid(s, id)) return null;
    const cap = bidCap(s, id);
    const seen = /* @__PURE__ */ new Set();
    const primaries = [];
    for (const k of s.auction.lots) {
      if (seen.has(k)) continue;
      const group = marriageBundle(s, k).filter((x) => s.auction.lots.includes(x));
      group.forEach((x) => seen.add(x));
      const primary = [...group].sort((a, b) => (charOf(a).n ?? 99) - (charOf(b).n ?? 99) || String(a).localeCompare(String(b)))[0];
      if (primary) primaries.push(primary);
    }
    const lots = [...primaries].sort(() => rng() - 0.5);
    const bids = {};
    if (cap > 0 && lots.length) {
      const first = cap >= 2 && rng() < 0.4 ? cap - 1 : cap;
      bids[lots[0]] = first;
      if (cap - first > 0 && lots[1]) bids[lots[1]] = cap - first;
    }
    return { action: "bid", bids: collapseCoupleBids(s, bids, s.auction.lots) };
  }
  if (s.phase === "draft") {
    if (picksLeft(s, id) < 1) return null;
    const options = s.draft.available.filter((k) => canPick(s, id, k));
    return options.length ? { action: "draft", card: pick2(options, rng) } : null;
  }
  if (s.phase === "pyrrhic") {
    const ev2 = commandFor(s, id, "pyrrhic");
    const foes = s.seats.filter((p) => p !== id && s.hold[p].length);
    if (canUseEvent(s, id, ev2) && foes.length && rng() < 0.85) return { action: "challenge", target: pick2(foes, rng) };
    return null;
  }
  if (s.phase !== "call" || !s.turn) return null;
  const key = s.turn.cards.find((k) => acting(s, id, k));
  if (!key) {
    if (!softReady(s, id)) return null;
    const free = (s.unpicked || []).filter((k) => !Object.values(s.reserved).includes(k));
    if (canSoftReserve(s, id) && free.length) return { action: "reserve", pick: pick2(free, rng) };
    if (canSoftCommand(s, id, "marriage") && rng() < 0.85) {
      const suitors = s.hold[id].filter(
        (k) => s.revealed[k] && Object.keys(s.owner).some((o) => o !== k && s.revealed[o] && canFormMarriage(s, k, o) && canDatePair(s, k, o))
      );
      if (suitors.length) {
        const mine2 = pick2(suitors, rng);
        const others = Object.keys(s.owner).filter((k) => k !== mine2 && s.revealed[k] && canFormMarriage(s, mine2, k) && canDatePair(s, mine2, k));
        if (others.length) return { action: "marry", mine: mine2, other: pick2(others, rng) };
      }
    }
    if (canSoftCommand(s, id, "conquest") && rng() < 0.85) {
      const targets = conquestTargets(s, id);
      if (targets.length) {
        const t2 = pick2(targets, rng);
        const allies = s.seats.filter((p) => p !== id && p !== t2.owner);
        return { action: "conquer", uid: t2.uid, ally: rng() < 0.5 && allies.length ? pick2(allies, rng) : null };
      }
    }
    if (canSoftCommand(s, id, "extravagance") && rng() < 0.85) {
      const total = extravaganceTotal(s, id);
      const others = s.seats.filter((p) => p !== id).sort((a, b) => s.gold[a] - s.gold[b]);
      const gifts = {};
      for (let i = 0; i < total; i++) gifts[others[i % others.length]] = (gifts[others[i % others.length]] || 0) + 1;
      return { action: "extravagance", gifts };
    }
    return null;
  }
  const t = s.turn;
  const step = t.step[key];
  const act = (msg) => ({ ...msg, card: key });
  if (step === "income") {
    const affordable = s.hand[id].some((u) => costOf(s, u) <= s.gold[id] + 2);
    return act({ action: affordable || s.deck.length < 2 ? "gold" : "cards" });
  }
  if (step === "keep") {
    const best = [...t.drawn[key]].sort((a, b) => costOf(s, b) - costOf(s, a))[0];
    return act({ action: "keep", uid: best });
  }
  if (t.stealFrom[key]) {
    const loot = s.city[t.stealFrom[key]].filter((u) => allowsDupDistricts(s) || !s.city[id].some((m) => s.cards[m] === s.cards[u]));
    if (loot.length) return act({ action: "steal", uid: pick2(loot, rng) });
  }
  const used = t.uses[key] || 0;
  const twice = s.hold[id].includes("weaver") ? 2 : 1;
  if (used < twice && rng() < 0.7) {
    const nums = nameableNumbers(s, key);
    if (["banditA", "banditB"].includes(key) && nums.length) return act({ action: "silence", number: pick2(nums, rng) });
    if (key === "thief" && nums.length) return act({ action: "rob", number: pick2(nums, rng) });
    if (key === "fighter") {
      const targets = hiddenPlayers(s, id);
      const guesses = (s.poolKeys || []).filter((k) => !s.hold[id].includes(k) && !s.revealed[k]);
      if (targets.length && guesses.length) return act({ action: "guess", target: pick2(targets, rng), guess: pick2(guesses, rng) });
    }
    if (key === "mage") {
      const richest = s.seats.filter((o) => o !== id).sort((a, b) => s.hand[b].length - s.hand[a].length)[0];
      if (richest && s.hand[richest].length > s.hand[id].length + 1) return act({ action: "swapHand", target: richest });
      if (s.hand[id].length) return act({ action: "redraw", uids: [s.hand[id][0]] });
    }
    const free = (s.unpicked || []).filter((k) => !Object.values(s.reserved).includes(k));
    if (key === "princess" && free.length) return act({ action: "reserve", pick: pick2(free, rng) });
    if (key === "official") {
      const buys = officialTargets(s, id);
      if (buys.length && rng() < 0.4) return act({ action: "buy", uid: pick2(buys, rng).uid });
    }
    if (key === "general") {
      const hits = generalTargets(s, id);
      if (hits.length && rng() < 0.4) return act({ action: "destroy", uid: pick2(hits, rng).uid });
    }
    if (key === "scholar" && s.city[id].length && s.gold[id] >= 1) return act({ action: "invest", uid: pick2(s.city[id], rng), n: Math.min(2, s.gold[id]) });
    if (key === "lucky" && s.gold[id] >= 1) return act({ action: "gamble" });
  }
  const eager = 0.85;
  const ev = (kind) => commandFor(s, id, kind);
  if (canUseEvent(s, id, ev("marriage")) && !t.dated[key] && rng() < eager) {
    const others = Object.keys(s.owner).filter((k) => k !== key && s.revealed[k] && canFormMarriage(s, key, k) && canDatePair(s, key, k));
    if ((partnersOf(s, key).length === 0 || key === "twins" && partnersOf(s, key).length < 2) && others.length) {
      return act({ action: "marry", mine: key, other: pick2(others, rng) });
    }
  }
  if (canUseEvent(s, id, ev("conquest")) && rng() < eager) {
    const targets = conquestTargets(s, id);
    if (targets.length) {
      const t2 = pick2(targets, rng);
      const allies = s.seats.filter((p) => p !== id && p !== t2.owner);
      return act({ action: "conquer", uid: t2.uid, ally: rng() < 0.5 && allies.length ? pick2(allies, rng) : null });
    }
  }
  if (canUseEvent(s, id, ev("extravagance")) && rng() < eager) {
    const total = extravaganceTotal(s, id);
    const others = s.seats.filter((p) => p !== id).sort((a, b) => s.gold[a] - s.gold[b]);
    const gifts = {};
    for (let i = 0; i < total; i++) gifts[others[i % others.length]] = (gifts[others[i % others.length]] || 0) + 1;
    return act({ action: "extravagance", gifts });
  }
  const buildable = s.hand[id].filter((u) => canBuild(s, id, key, u)).sort((a, b) => costOf(s, b) - costOf(s, a));
  if (buildable.length) return act({ action: "build", uid: buildable[0] });
  return act({ action: "end" });
}
var EVENT_KEYS = Object.keys(EVENTS);
export {
  COMMAND_DEAL_EVERY,
  COMMAND_ROUNDS,
  PLAN_MAX_BUILDS,
  PRACTICE_MAX,
  QUIZ_N,
  REWARD,
  acting,
  activeSeats,
  allowsDupDistricts,
  answer,
  answerCivilExam,
  answerPractice,
  answerQuiz,
  bidCap,
  botMove,
  buildLimit,
  canBid,
  canBuild,
  canChallengeEarly,
  canCivilExam,
  canDatePair,
  canFormMarriage,
  canPick,
  canPractice,
  canSoftCommand,
  canSoftReserve,
  canUseEvent,
  challenge,
  charismaOf,
  cleanBids,
  collapseCoupleBids,
  commandFor,
  commandSnap,
  conquestTargets,
  conquestTierCapFromValue,
  conquestValueMeetsFrame,
  dateRefuseCostForFrame,
  diceHasPlayer,
  districtLetter,
  draftPick,
  extravaganceTotal,
  generalTargets,
  hasBid,
  hiddenPlayers,
  isOut,
  joinLate,
  kickSeat,
  launchDice,
  letterOf,
  makeRng,
  marriageBundle,
  marriageRefuseCost,
  meetsTier,
  nameableNumbers,
  neighbours,
  numberOf,
  officialTargets,
  ownerOf,
  partnersOf,
  picksLeft,
  placeBids,
  planOf,
  pyrrhicRefuseCost,
  quizCount,
  quizLeft,
  redrawCommand,
  refuseCostForFrame,
  score,
  scoreBreakdown,
  setPlan,
  settingsOf,
  setupSultan,
  softAction,
  softReady,
  softWindow,
  startCivilExam,
  startPractice,
  statOf,
  timeout,
  turnAction,
  valueOf,
  waitingOn
};
