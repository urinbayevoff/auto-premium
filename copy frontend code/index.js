(function () {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        r(o);
    new MutationObserver(o => {
        for (const s of o)
            if (s.type === "childList")
                for (const l of s.addedNodes)
                    l.tagName === "LINK" && l.rel === "modulepreload" && r(l)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(o) {
        const s = {};
        return o.integrity && (s.integrity = o.integrity),
            o.referrerPolicy && (s.referrerPolicy = o.referrerPolicy),
            o.crossOrigin === "use-credentials" ? s.credentials = "include" : o.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin",
            s
    }
    function r(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const s = n(o);
        fetch(o.href, s)
    }
}
)();
function zd(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var lc = {
    exports: {}
}
    , eo = {}
    , ac = {
        exports: {}
    }
    , Q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dr = Symbol.for("react.element")
    , Cd = Symbol.for("react.portal")
    , _d = Symbol.for("react.fragment")
    , Id = Symbol.for("react.strict_mode")
    , Td = Symbol.for("react.profiler")
    , Ed = Symbol.for("react.provider")
    , Md = Symbol.for("react.context")
    , Ld = Symbol.for("react.forward_ref")
    , $d = Symbol.for("react.suspense")
    , Fd = Symbol.for("react.memo")
    , Pd = Symbol.for("react.lazy")
    , Ol = Symbol.iterator;
function Rd(e) {
    return e === null || typeof e != "object" ? null : (e = Ol && e[Ol] || e["@@iterator"],
        typeof e == "function" ? e : null)
}
var cc = {
    isMounted: function () {
        return !1
    },
    enqueueForceUpdate: function () { },
    enqueueReplaceState: function () { },
    enqueueSetState: function () { }
}
    , uc = Object.assign
    , dc = {};
function Gn(e, t, n) {
    this.props = e,
        this.context = t,
        this.refs = dc,
        this.updater = n || cc
}
Gn.prototype.isReactComponent = {};
Gn.prototype.setState = function (e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
    ;
Gn.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
    ;
function fc() { }
fc.prototype = Gn.prototype;
function Us(e, t, n) {
    this.props = e,
        this.context = t,
        this.refs = dc,
        this.updater = n || cc
}
var Ys = Us.prototype = new fc;
Ys.constructor = Us;
uc(Ys, Gn.prototype);
Ys.isPureReactComponent = !0;
var Hl = Array.isArray
    , pc = Object.prototype.hasOwnProperty
    , qs = {
        current: null
    }
    , hc = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
function mc(e, t, n) {
    var r, o = {}, s = null, l = null;
    if (t != null)
        for (r in t.ref !== void 0 && (l = t.ref),
            t.key !== void 0 && (s = "" + t.key),
            t)
            pc.call(t, r) && !hc.hasOwnProperty(r) && (o[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        o.children = n;
    else if (1 < a) {
        for (var c = Array(a), u = 0; u < a; u++)
            c[u] = arguments[u + 2];
        o.children = c
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
            a)
            o[r] === void 0 && (o[r] = a[r]);
    return {
        $$typeof: Dr,
        type: e,
        key: s,
        ref: l,
        props: o,
        _owner: qs.current
    }
}
function Nd(e, t) {
    return {
        $$typeof: Dr,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Ks(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Dr
}
function Wd(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function (n) {
        return t[n]
    })
}
var Ul = /\/+/g;
function xo(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Wd("" + e.key) : t.toString(36)
}
function yi(e, t, n, r, o) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var l = !1;
    if (e === null)
        l = !0;
    else
        switch (s) {
            case "string":
            case "number":
                l = !0;
                break;
            case "object":
                switch (e.$$typeof) {
                    case Dr:
                    case Cd:
                        l = !0
                }
        }
    if (l)
        return l = e,
            o = o(l),
            e = r === "" ? "." + xo(l, 0) : r,
            Hl(o) ? (n = "",
                e != null && (n = e.replace(Ul, "$&/") + "/"),
                yi(o, t, n, "", function (u) {
                    return u
                })) : o != null && (Ks(o) && (o = Nd(o, n + (!o.key || l && l.key === o.key ? "" : ("" + o.key).replace(Ul, "$&/") + "/") + e)),
                    t.push(o)),
            1;
    if (l = 0,
        r = r === "" ? "." : r + ":",
        Hl(e))
        for (var a = 0; a < e.length; a++) {
            s = e[a];
            var c = r + xo(s, a);
            l += yi(s, t, n, c, o)
        }
    else if (c = Rd(e),
        typeof c == "function")
        for (e = c.call(e),
            a = 0; !(s = e.next()).done;)
            s = s.value,
                c = r + xo(s, a++),
                l += yi(s, t, n, c, o);
    else if (s === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return l
}
function Vr(e, t, n) {
    if (e == null)
        return e;
    var r = []
        , o = 0;
    return yi(e, r, "", "", function (s) {
        return t.call(n, s, o++)
    }),
        r
}
function Bd(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
            t.then(function (n) {
                (e._status === 0 || e._status === -1) && (e._status = 1,
                    e._result = n)
            }, function (n) {
                (e._status === 0 || e._status === -1) && (e._status = 2,
                    e._result = n)
            }),
            e._status === -1 && (e._status = 0,
                e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var Fe = {
    current: null
}
    , xi = {
        transition: null
    }
    , Dd = {
        ReactCurrentDispatcher: Fe,
        ReactCurrentBatchConfig: xi,
        ReactCurrentOwner: qs
    };
function gc() {
    throw Error("act(...) is not supported in production builds of React.")
}
Q.Children = {
    map: Vr,
    forEach: function (e, t, n) {
        Vr(e, function () {
            t.apply(this, arguments)
        }, n)
    },
    count: function (e) {
        var t = 0;
        return Vr(e, function () {
            t++
        }),
            t
    },
    toArray: function (e) {
        return Vr(e, function (t) {
            return t
        }) || []
    },
    only: function (e) {
        if (!Ks(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
Q.Component = Gn;
Q.Fragment = _d;
Q.Profiler = Td;
Q.PureComponent = Us;
Q.StrictMode = Id;
Q.Suspense = $d;
Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Dd;
Q.act = gc;
Q.cloneElement = function (e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = uc({}, e.props)
        , o = e.key
        , s = e.ref
        , l = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (s = t.ref,
            l = qs.current),
            t.key !== void 0 && (o = "" + t.key),
            e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (c in t)
            pc.call(t, c) && !hc.hasOwnProperty(c) && (r[c] = t[c] === void 0 && a !== void 0 ? a[c] : t[c])
    }
    var c = arguments.length - 2;
    if (c === 1)
        r.children = n;
    else if (1 < c) {
        a = Array(c);
        for (var u = 0; u < c; u++)
            a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: Dr,
        type: e.type,
        key: o,
        ref: s,
        props: r,
        _owner: l
    }
}
    ;
Q.createContext = function (e) {
    return e = {
        $$typeof: Md,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
        e.Provider = {
            $$typeof: Ed,
            _context: e
        },
        e.Consumer = e
}
    ;
Q.createElement = mc;
Q.createFactory = function (e) {
    var t = mc.bind(null, e);
    return t.type = e,
        t
}
    ;
Q.createRef = function () {
    return {
        current: null
    }
}
    ;
Q.forwardRef = function (e) {
    return {
        $$typeof: Ld,
        render: e
    }
}
    ;
Q.isValidElement = Ks;
Q.lazy = function (e) {
    return {
        $$typeof: Pd,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Bd
    }
}
    ;
Q.memo = function (e, t) {
    return {
        $$typeof: Fd,
        type: e,
        compare: t === void 0 ? null : t
    }
}
    ;
Q.startTransition = function (e) {
    var t = xi.transition;
    xi.transition = {};
    try {
        e()
    } finally {
        xi.transition = t
    }
}
    ;
Q.unstable_act = gc;
Q.useCallback = function (e, t) {
    return Fe.current.useCallback(e, t)
}
    ;
Q.useContext = function (e) {
    return Fe.current.useContext(e)
}
    ;
Q.useDebugValue = function () { }
    ;
Q.useDeferredValue = function (e) {
    return Fe.current.useDeferredValue(e)
}
    ;
Q.useEffect = function (e, t) {
    return Fe.current.useEffect(e, t)
}
    ;
Q.useId = function () {
    return Fe.current.useId()
}
    ;
Q.useImperativeHandle = function (e, t, n) {
    return Fe.current.useImperativeHandle(e, t, n)
}
    ;
Q.useInsertionEffect = function (e, t) {
    return Fe.current.useInsertionEffect(e, t)
}
    ;
Q.useLayoutEffect = function (e, t) {
    return Fe.current.useLayoutEffect(e, t)
}
    ;
Q.useMemo = function (e, t) {
    return Fe.current.useMemo(e, t)
}
    ;
Q.useReducer = function (e, t, n) {
    return Fe.current.useReducer(e, t, n)
}
    ;
Q.useRef = function (e) {
    return Fe.current.useRef(e)
}
    ;
Q.useState = function (e) {
    return Fe.current.useState(e)
}
    ;
Q.useSyncExternalStore = function (e, t, n) {
    return Fe.current.useSyncExternalStore(e, t, n)
}
    ;
Q.useTransition = function () {
    return Fe.current.useTransition()
}
    ;
Q.version = "18.3.1";
ac.exports = Q;
var w = ac.exports;
const Ad = zd(w);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Od = w
    , Hd = Symbol.for("react.element")
    , Ud = Symbol.for("react.fragment")
    , Yd = Object.prototype.hasOwnProperty
    , qd = Od.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
    , Kd = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
function yc(e, t, n) {
    var r, o = {}, s = null, l = null;
    n !== void 0 && (s = "" + n),
        t.key !== void 0 && (s = "" + t.key),
        t.ref !== void 0 && (l = t.ref);
    for (r in t)
        Yd.call(t, r) && !Kd.hasOwnProperty(r) && (o[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
            t)
            o[r] === void 0 && (o[r] = t[r]);
    return {
        $$typeof: Hd,
        type: e,
        key: s,
        ref: l,
        props: o,
        _owner: qd.current
    }
}
eo.Fragment = Ud;
eo.jsx = yc;
eo.jsxs = yc;
lc.exports = eo;
var i = lc.exports
    , Ko = {}
    , xc = {
        exports: {}
    }
    , qe = {}
    , vc = {
        exports: {}
    }
    , kc = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function (e) {
    function t(P, A) {
        var Y = P.length;
        P.push(A);
        e: for (; 0 < Y;) {
            var ie = Y - 1 >>> 1
                , I = P[ie];
            if (0 < o(I, A))
                P[ie] = A,
                    P[Y] = I,
                    Y = ie;
            else
                break e
        }
    }
    function n(P) {
        return P.length === 0 ? null : P[0]
    }
    function r(P) {
        if (P.length === 0)
            return null;
        var A = P[0]
            , Y = P.pop();
        if (Y !== A) {
            P[0] = Y;
            e: for (var ie = 0, I = P.length, K = I >>> 1; ie < K;) {
                var B = 2 * (ie + 1) - 1
                    , U = P[B]
                    , V = B + 1
                    , q = P[V];
                if (0 > o(U, Y))
                    V < I && 0 > o(q, U) ? (P[ie] = q,
                        P[V] = Y,
                        ie = V) : (P[ie] = U,
                            P[B] = Y,
                            ie = B);
                else if (V < I && 0 > o(q, Y))
                    P[ie] = q,
                        P[V] = Y,
                        ie = V;
                else
                    break e
            }
        }
        return A
    }
    function o(P, A) {
        var Y = P.sortIndex - A.sortIndex;
        return Y !== 0 ? Y : P.id - A.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var s = performance;
        e.unstable_now = function () {
            return s.now()
        }
    } else {
        var l = Date
            , a = l.now();
        e.unstable_now = function () {
            return l.now() - a
        }
    }
    var c = []
        , u = []
        , h = 1
        , g = null
        , f = 3
        , x = !1
        , y = !1
        , S = !1
        , b = typeof setTimeout == "function" ? setTimeout : null
        , p = typeof clearTimeout == "function" ? clearTimeout : null
        , d = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function m(P) {
        for (var A = n(u); A !== null;) {
            if (A.callback === null)
                r(u);
            else if (A.startTime <= P)
                r(u),
                    A.sortIndex = A.expirationTime,
                    t(c, A);
            else
                break;
            A = n(u)
        }
    }
    function v(P) {
        if (S = !1,
            m(P),
            !y)
            if (n(c) !== null)
                y = !0,
                    oe(k);
            else {
                var A = n(u);
                A !== null && te(v, A.startTime - P)
            }
    }
    function k(P, A) {
        y = !1,
            S && (S = !1,
                p(_),
                _ = -1),
            x = !0;
        var Y = f;
        try {
            for (m(A),
                g = n(c); g !== null && (!(g.expirationTime > A) || P && !z());) {
                var ie = g.callback;
                if (typeof ie == "function") {
                    g.callback = null,
                        f = g.priorityLevel;
                    var I = ie(g.expirationTime <= A);
                    A = e.unstable_now(),
                        typeof I == "function" ? g.callback = I : g === n(c) && r(c),
                        m(A)
                } else
                    r(c);
                g = n(c)
            }
            if (g !== null)
                var K = !0;
            else {
                var B = n(u);
                B !== null && te(v, B.startTime - A),
                    K = !1
            }
            return K
        } finally {
            g = null,
                f = Y,
                x = !1
        }
    }
    var j = !1
        , C = null
        , _ = -1
        , F = 5
        , T = -1;
    function z() {
        return !(e.unstable_now() - T < F)
    }
    function R() {
        if (C !== null) {
            var P = e.unstable_now();
            T = P;
            var A = !0;
            try {
                A = C(!0, P)
            } finally {
                A ? X() : (j = !1,
                    C = null)
            }
        } else
            j = !1
    }
    var X;
    if (typeof d == "function")
        X = function () {
            d(R)
        }
            ;
    else if (typeof MessageChannel < "u") {
        var G = new MessageChannel
            , he = G.port2;
        G.port1.onmessage = R,
            X = function () {
                he.postMessage(null)
            }
    } else
        X = function () {
            b(R, 0)
        }
            ;
    function oe(P) {
        C = P,
            j || (j = !0,
                X())
    }
    function te(P, A) {
        _ = b(function () {
            P(e.unstable_now())
        }, A)
    }
    e.unstable_IdlePriority = 5,
        e.unstable_ImmediatePriority = 1,
        e.unstable_LowPriority = 4,
        e.unstable_NormalPriority = 3,
        e.unstable_Profiling = null,
        e.unstable_UserBlockingPriority = 2,
        e.unstable_cancelCallback = function (P) {
            P.callback = null
        }
        ,
        e.unstable_continueExecution = function () {
            y || x || (y = !0,
                oe(k))
        }
        ,
        e.unstable_forceFrameRate = function (P) {
            0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < P ? Math.floor(1e3 / P) : 5
        }
        ,
        e.unstable_getCurrentPriorityLevel = function () {
            return f
        }
        ,
        e.unstable_getFirstCallbackNode = function () {
            return n(c)
        }
        ,
        e.unstable_next = function (P) {
            switch (f) {
                case 1:
                case 2:
                case 3:
                    var A = 3;
                    break;
                default:
                    A = f
            }
            var Y = f;
            f = A;
            try {
                return P()
            } finally {
                f = Y
            }
        }
        ,
        e.unstable_pauseExecution = function () { }
        ,
        e.unstable_requestPaint = function () { }
        ,
        e.unstable_runWithPriority = function (P, A) {
            switch (P) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    P = 3
            }
            var Y = f;
            f = P;
            try {
                return A()
            } finally {
                f = Y
            }
        }
        ,
        e.unstable_scheduleCallback = function (P, A, Y) {
            var ie = e.unstable_now();
            switch (typeof Y == "object" && Y !== null ? (Y = Y.delay,
                Y = typeof Y == "number" && 0 < Y ? ie + Y : ie) : Y = ie,
            P) {
                case 1:
                    var I = -1;
                    break;
                case 2:
                    I = 250;
                    break;
                case 5:
                    I = 1073741823;
                    break;
                case 4:
                    I = 1e4;
                    break;
                default:
                    I = 5e3
            }
            return I = Y + I,
                P = {
                    id: h++,
                    callback: A,
                    priorityLevel: P,
                    startTime: Y,
                    expirationTime: I,
                    sortIndex: -1
                },
                Y > ie ? (P.sortIndex = Y,
                    t(u, P),
                    n(c) === null && P === n(u) && (S ? (p(_),
                        _ = -1) : S = !0,
                        te(v, Y - ie))) : (P.sortIndex = I,
                            t(c, P),
                            y || x || (y = !0,
                                oe(k))),
                P
        }
        ,
        e.unstable_shouldYield = z,
        e.unstable_wrapCallback = function (P) {
            var A = f;
            return function () {
                var Y = f;
                f = A;
                try {
                    return P.apply(this, arguments)
                } finally {
                    f = Y
                }
            }
        }
}
)(kc);
vc.exports = kc;
var Xd = vc.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vd = w
    , Ye = Xd;
function $(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var jc = new Set
    , br = {};
function pn(e, t) {
    Hn(e, t),
        Hn(e + "Capture", t)
}
function Hn(e, t) {
    for (br[e] = t,
        e = 0; e < t.length; e++)
        jc.add(t[e])
}
var jt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
    , Xo = Object.prototype.hasOwnProperty
    , Qd = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
    , Yl = {}
    , ql = {};
function Gd(e) {
    return Xo.call(ql, e) ? !0 : Xo.call(Yl, e) ? !1 : Qd.test(e) ? ql[e] = !0 : (Yl[e] = !0,
        !1)
}
function Zd(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
                e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}
function Jd(e, t, n, r) {
    if (t === null || typeof t > "u" || Zd(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
            case 3:
                return !t;
            case 4:
                return t === !1;
            case 5:
                return isNaN(t);
            case 6:
                return isNaN(t) || 1 > t
        }
    return !1
}
function Pe(e, t, n, r, o, s, l) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
        this.attributeName = r,
        this.attributeNamespace = o,
        this.mustUseProperty = n,
        this.propertyName = e,
        this.type = t,
        this.sanitizeURL = s,
        this.removeEmptyString = l
}
var _e = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function (e) {
    _e[e] = new Pe(e, 0, !1, e, null, !1, !1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function (e) {
    var t = e[0];
    _e[t] = new Pe(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
    _e[e] = new Pe(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (e) {
    _e[e] = new Pe(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function (e) {
    _e[e] = new Pe(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function (e) {
    _e[e] = new Pe(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function (e) {
    _e[e] = new Pe(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function (e) {
    _e[e] = new Pe(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function (e) {
    _e[e] = new Pe(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var Xs = /[\-:]([a-z])/g;
function Vs(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function (e) {
    var t = e.replace(Xs, Vs);
    _e[t] = new Pe(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function (e) {
    var t = e.replace(Xs, Vs);
    _e[t] = new Pe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
    var t = e.replace(Xs, Vs);
    _e[t] = new Pe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function (e) {
    _e[e] = new Pe(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
_e.xlinkHref = new Pe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function (e) {
    _e[e] = new Pe(e, 1, !1, e.toLowerCase(), null, !0, !0)
});
function Qs(e, t, n, r) {
    var o = _e.hasOwnProperty(t) ? _e[t] : null;
    (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Jd(t, n, o, r) && (n = null),
        r || o === null ? Gd(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName,
            r = o.attributeNamespace,
            n === null ? e.removeAttribute(t) : (o = o.type,
                n = o === 3 || o === 4 && n === !0 ? "" : "" + n,
                r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var zt = Vd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
    , Qr = Symbol.for("react.element")
    , Sn = Symbol.for("react.portal")
    , bn = Symbol.for("react.fragment")
    , Gs = Symbol.for("react.strict_mode")
    , Vo = Symbol.for("react.profiler")
    , Sc = Symbol.for("react.provider")
    , bc = Symbol.for("react.context")
    , Zs = Symbol.for("react.forward_ref")
    , Qo = Symbol.for("react.suspense")
    , Go = Symbol.for("react.suspense_list")
    , Js = Symbol.for("react.memo")
    , _t = Symbol.for("react.lazy")
    , wc = Symbol.for("react.offscreen")
    , Kl = Symbol.iterator;
function er(e) {
    return e === null || typeof e != "object" ? null : (e = Kl && e[Kl] || e["@@iterator"],
        typeof e == "function" ? e : null)
}
var pe = Object.assign, vo;
function ar(e) {
    if (vo === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            vo = t && t[1] || ""
        }
    return `
` + vo + e
}
var ko = !1;
function jo(e, t) {
    if (!e || ko)
        return "";
    ko = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function () {
                throw Error()
            }
                ,
                Object.defineProperty(t.prototype, "props", {
                    set: function () {
                        throw Error()
                    }
                }),
                typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var o = u.stack.split(`
`), s = r.stack.split(`
`), l = o.length - 1, a = s.length - 1; 1 <= l && 0 <= a && o[l] !== s[a];)
                a--;
            for (; 1 <= l && 0 <= a; l--,
                a--)
                if (o[l] !== s[a]) {
                    if (l !== 1 || a !== 1)
                        do
                            if (l--,
                                a--,
                                0 > a || o[l] !== s[a]) {
                                var c = `
` + o[l].replace(" at new ", " at ");
                                return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)),
                                    c
                            }
                        while (1 <= l && 0 <= a);
                    break
                }
        }
    } finally {
        ko = !1,
            Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? ar(e) : ""
}
function ef(e) {
    switch (e.tag) {
        case 5:
            return ar(e.type);
        case 16:
            return ar("Lazy");
        case 13:
            return ar("Suspense");
        case 19:
            return ar("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = jo(e.type, !1),
                e;
        case 11:
            return e = jo(e.type.render, !1),
                e;
        case 1:
            return e = jo(e.type, !0),
                e;
        default:
            return ""
    }
}
function Zo(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
        case bn:
            return "Fragment";
        case Sn:
            return "Portal";
        case Vo:
            return "Profiler";
        case Gs:
            return "StrictMode";
        case Qo:
            return "Suspense";
        case Go:
            return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
            case bc:
                return (e.displayName || "Context") + ".Consumer";
            case Sc:
                return (e._context.displayName || "Context") + ".Provider";
            case Zs:
                var t = e.render;
                return e = e.displayName,
                    e || (e = t.displayName || t.name || "",
                        e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                    e;
            case Js:
                return t = e.displayName || null,
                    t !== null ? t : Zo(e.type) || "Memo";
            case _t:
                t = e._payload,
                    e = e._init;
                try {
                    return Zo(e(t))
                } catch { }
        }
    return null
}
function tf(e) {
    var t = e.type;
    switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render,
                e = e.displayName || e.name || "",
                t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return Zo(t);
        case 8:
            return t === Gs ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function")
                return t.displayName || t.name || null;
            if (typeof t == "string")
                return t
    }
    return null
}
function Ht(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}
function zc(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function nf(e) {
    var t = zc(e) ? "checked" : "value"
        , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
        , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var o = n.get
            , s = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
                return o.call(this)
            },
            set: function (l) {
                r = "" + l,
                    s.call(this, l)
            }
        }),
            Object.defineProperty(e, t, {
                enumerable: n.enumerable
            }),
        {
            getValue: function () {
                return r
            },
            setValue: function (l) {
                r = "" + l
            },
            stopTracking: function () {
                e._valueTracker = null,
                    delete e[t]
            }
        }
    }
}
function Gr(e) {
    e._valueTracker || (e._valueTracker = nf(e))
}
function Cc(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
        , r = "";
    return e && (r = zc(e) ? e.checked ? "true" : "false" : e.value),
        e = r,
        e !== n ? (t.setValue(e),
            !0) : !1
}
function Ti(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function Jo(e, t) {
    var n = t.checked;
    return pe({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Xl(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
        , r = t.checked != null ? t.checked : t.defaultChecked;
    n = Ht(t.value != null ? t.value : n),
        e._wrapperState = {
            initialChecked: r,
            initialValue: n,
            controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
        }
}
function _c(e, t) {
    t = t.checked,
        t != null && Qs(e, "checked", t, !1)
}
function es(e, t) {
    _c(e, t);
    var n = Ht(t.value)
        , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? ts(e, t.type, n) : t.hasOwnProperty("defaultValue") && ts(e, t.type, Ht(t.defaultValue)),
        t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function Vl(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
            n || t === e.value || (e.value = t),
            e.defaultValue = t
    }
    n = e.name,
        n !== "" && (e.name = ""),
        e.defaultChecked = !!e._wrapperState.initialChecked,
        n !== "" && (e.name = n)
}
function ts(e, t, n) {
    (t !== "number" || Ti(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var cr = Array.isArray;
function Fn(e, t, n, r) {
    if (e = e.options,
        t) {
        t = {};
        for (var o = 0; o < n.length; o++)
            t["$" + n[o]] = !0;
        for (n = 0; n < e.length; n++)
            o = t.hasOwnProperty("$" + e[n].value),
                e[n].selected !== o && (e[n].selected = o),
                o && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Ht(n),
            t = null,
            o = 0; o < e.length; o++) {
            if (e[o].value === n) {
                e[o].selected = !0,
                    r && (e[o].defaultSelected = !0);
                return
            }
            t !== null || e[o].disabled || (t = e[o])
        }
        t !== null && (t.selected = !0)
    }
}
function ns(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error($(91));
    return pe({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function Ql(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
            t = t.defaultValue,
            n != null) {
            if (t != null)
                throw Error($(92));
            if (cr(n)) {
                if (1 < n.length)
                    throw Error($(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
            n = t
    }
    e._wrapperState = {
        initialValue: Ht(n)
    }
}
function Ic(e, t) {
    var n = Ht(t.value)
        , r = Ht(t.defaultValue);
    n != null && (n = "" + n,
        n !== e.value && (e.value = n),
        t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
        r != null && (e.defaultValue = "" + r)
}
function Gl(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function Tc(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}
function rs(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Tc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Zr, Ec = function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function (t, n, r, o) {
        MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, o)
        })
    }
        : e
}(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
    else {
        for (Zr = Zr || document.createElement("div"),
            Zr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = Zr.firstChild; e.firstChild;)
            e.removeChild(e.firstChild);
        for (; t.firstChild;)
            e.appendChild(t.firstChild)
    }
});
function wr(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var fr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
    , rf = ["Webkit", "ms", "Moz", "O"];
Object.keys(fr).forEach(function (e) {
    rf.forEach(function (t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
            fr[t] = fr[e]
    })
});
function Mc(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || fr.hasOwnProperty(e) && fr[e] ? ("" + t).trim() : t + "px"
}
function Lc(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
                , o = Mc(n, t[n], r);
            n === "float" && (n = "cssFloat"),
                r ? e.setProperty(n, o) : e[n] = o
        }
}
var of = pe({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function is(e, t) {
    if (t) {
        if (of[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error($(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error($(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML))
                throw Error($(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error($(62))
    }
}
function os(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
    }
}
var ss = null;
function el(e) {
    return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
}
var ls = null
    , Pn = null
    , Rn = null;
function Zl(e) {
    if (e = Hr(e)) {
        if (typeof ls != "function")
            throw Error($(280));
        var t = e.stateNode;
        t && (t = oo(t),
            ls(e.stateNode, e.type, t))
    }
}
function $c(e) {
    Pn ? Rn ? Rn.push(e) : Rn = [e] : Pn = e
}
function Fc() {
    if (Pn) {
        var e = Pn
            , t = Rn;
        if (Rn = Pn = null,
            Zl(e),
            t)
            for (e = 0; e < t.length; e++)
                Zl(t[e])
    }
}
function Pc(e, t) {
    return e(t)
}
function Rc() { }
var So = !1;
function Nc(e, t, n) {
    if (So)
        return e(t, n);
    So = !0;
    try {
        return Pc(e, t, n)
    } finally {
        So = !1,
            (Pn !== null || Rn !== null) && (Rc(),
                Fc())
    }
}
function zr(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = oo(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (r = !r.disabled) || (e = e.type,
                r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
                e = !r;
            break e;
        default:
            e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error($(231, t, typeof n));
    return n
}
var as = !1;
if (jt)
    try {
        var tr = {};
        Object.defineProperty(tr, "passive", {
            get: function () {
                as = !0
            }
        }),
            window.addEventListener("test", tr, tr),
            window.removeEventListener("test", tr, tr)
    } catch {
        as = !1
    }
function sf(e, t, n, r, o, s, l, a, c) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (h) {
        this.onError(h)
    }
}
var pr = !1
    , Ei = null
    , Mi = !1
    , cs = null
    , lf = {
        onError: function (e) {
            pr = !0,
                Ei = e
        }
    };
function af(e, t, n, r, o, s, l, a, c) {
    pr = !1,
        Ei = null,
        sf.apply(lf, arguments)
}
function cf(e, t, n, r, o, s, l, a, c) {
    if (af.apply(this, arguments),
        pr) {
        if (pr) {
            var u = Ei;
            pr = !1,
                Ei = null
        } else
            throw Error($(198));
        Mi || (Mi = !0,
            cs = u)
    }
}
function hn(e) {
    var t = e
        , n = e;
    if (e.alternate)
        for (; t.return;)
            t = t.return;
    else {
        e = t;
        do
            t = e,
                t.flags & 4098 && (n = t.return),
                e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function Wc(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
            return t.dehydrated
    }
    return null
}
function Jl(e) {
    if (hn(e) !== e)
        throw Error($(188))
}
function uf(e) {
    var t = e.alternate;
    if (!t) {
        if (t = hn(e),
            t === null)
            throw Error($(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ;) {
        var o = n.return;
        if (o === null)
            break;
        var s = o.alternate;
        if (s === null) {
            if (r = o.return,
                r !== null) {
                n = r;
                continue
            }
            break
        }
        if (o.child === s.child) {
            for (s = o.child; s;) {
                if (s === n)
                    return Jl(o),
                        e;
                if (s === r)
                    return Jl(o),
                        t;
                s = s.sibling
            }
            throw Error($(188))
        }
        if (n.return !== r.return)
            n = o,
                r = s;
        else {
            for (var l = !1, a = o.child; a;) {
                if (a === n) {
                    l = !0,
                        n = o,
                        r = s;
                    break
                }
                if (a === r) {
                    l = !0,
                        r = o,
                        n = s;
                    break
                }
                a = a.sibling
            }
            if (!l) {
                for (a = s.child; a;) {
                    if (a === n) {
                        l = !0,
                            n = s,
                            r = o;
                        break
                    }
                    if (a === r) {
                        l = !0,
                            r = s,
                            n = o;
                        break
                    }
                    a = a.sibling
                }
                if (!l)
                    throw Error($(189))
            }
        }
        if (n.alternate !== r)
            throw Error($(190))
    }
    if (n.tag !== 3)
        throw Error($(188));
    return n.stateNode.current === n ? e : t
}
function Bc(e) {
    return e = uf(e),
        e !== null ? Dc(e) : null
}
function Dc(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null;) {
        var t = Dc(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var Ac = Ye.unstable_scheduleCallback
    , ea = Ye.unstable_cancelCallback
    , df = Ye.unstable_shouldYield
    , ff = Ye.unstable_requestPaint
    , ge = Ye.unstable_now
    , pf = Ye.unstable_getCurrentPriorityLevel
    , tl = Ye.unstable_ImmediatePriority
    , Oc = Ye.unstable_UserBlockingPriority
    , Li = Ye.unstable_NormalPriority
    , hf = Ye.unstable_LowPriority
    , Hc = Ye.unstable_IdlePriority
    , to = null
    , ft = null;
function mf(e) {
    if (ft && typeof ft.onCommitFiberRoot == "function")
        try {
            ft.onCommitFiberRoot(to, e, void 0, (e.current.flags & 128) === 128)
        } catch { }
}
var ot = Math.clz32 ? Math.clz32 : xf
    , gf = Math.log
    , yf = Math.LN2;
function xf(e) {
    return e >>>= 0,
        e === 0 ? 32 : 31 - (gf(e) / yf | 0) | 0
}
var Jr = 64
    , ei = 4194304;
function ur(e) {
    switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
    }
}
function $i(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
        , o = e.suspendedLanes
        , s = e.pingedLanes
        , l = n & 268435455;
    if (l !== 0) {
        var a = l & ~o;
        a !== 0 ? r = ur(a) : (s &= l,
            s !== 0 && (r = ur(s)))
    } else
        l = n & ~o,
            l !== 0 ? r = ur(l) : s !== 0 && (r = ur(s));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & o) && (o = r & -r,
        s = t & -t,
        o >= s || o === 16 && (s & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
        t = e.entangledLanes,
        t !== 0)
        for (e = e.entanglements,
            t &= r; 0 < t;)
            n = 31 - ot(t),
                o = 1 << n,
                r |= e[n],
                t &= ~o;
    return r
}
function vf(e, t) {
    switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
    }
}
function kf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, s = e.pendingLanes; 0 < s;) {
        var l = 31 - ot(s)
            , a = 1 << l
            , c = o[l];
        c === -1 ? (!(a & n) || a & r) && (o[l] = vf(a, t)) : c <= t && (e.expiredLanes |= a),
            s &= ~a
    }
}
function us(e) {
    return e = e.pendingLanes & -1073741825,
        e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Uc() {
    var e = Jr;
    return Jr <<= 1,
        !(Jr & 4194240) && (Jr = 64),
        e
}
function bo(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function Ar(e, t, n) {
    e.pendingLanes |= t,
        t !== 536870912 && (e.suspendedLanes = 0,
            e.pingedLanes = 0),
        e = e.eventTimes,
        t = 31 - ot(t),
        e[t] = n
}
function jf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.expiredLanes &= t,
        e.mutableReadLanes &= t,
        e.entangledLanes &= t,
        t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var o = 31 - ot(n)
            , s = 1 << o;
        t[o] = 0,
            r[o] = -1,
            e[o] = -1,
            n &= ~s
    }
}
function nl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var r = 31 - ot(n)
            , o = 1 << r;
        o & t | e[r] & t && (e[r] |= t),
            n &= ~o
    }
}
var re = 0;
function Yc(e) {
    return e &= -e,
        1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var qc, rl, Kc, Xc, Vc, ds = !1, ti = [], Ft = null, Pt = null, Rt = null, Cr = new Map, _r = new Map, Tt = [], Sf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function ta(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            Ft = null;
            break;
        case "dragenter":
        case "dragleave":
            Pt = null;
            break;
        case "mouseover":
        case "mouseout":
            Rt = null;
            break;
        case "pointerover":
        case "pointerout":
            Cr.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            _r.delete(t.pointerId)
    }
}
function nr(e, t, n, r, o, s) {
    return e === null || e.nativeEvent !== s ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [o]
    },
        t !== null && (t = Hr(t),
            t !== null && rl(t)),
        e) : (e.eventSystemFlags |= r,
            t = e.targetContainers,
            o !== null && t.indexOf(o) === -1 && t.push(o),
            e)
}
function bf(e, t, n, r, o) {
    switch (t) {
        case "focusin":
            return Ft = nr(Ft, e, t, n, r, o),
                !0;
        case "dragenter":
            return Pt = nr(Pt, e, t, n, r, o),
                !0;
        case "mouseover":
            return Rt = nr(Rt, e, t, n, r, o),
                !0;
        case "pointerover":
            var s = o.pointerId;
            return Cr.set(s, nr(Cr.get(s) || null, e, t, n, r, o)),
                !0;
        case "gotpointercapture":
            return s = o.pointerId,
                _r.set(s, nr(_r.get(s) || null, e, t, n, r, o)),
                !0
    }
    return !1
}
function Qc(e) {
    var t = tn(e.target);
    if (t !== null) {
        var n = hn(t);
        if (n !== null) {
            if (t = n.tag,
                t === 13) {
                if (t = Wc(n),
                    t !== null) {
                    e.blockedOn = t,
                        Vc(e.priority, function () {
                            Kc(n)
                        });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function vi(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = fs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            ss = r,
                n.target.dispatchEvent(r),
                ss = null
        } else
            return t = Hr(n),
                t !== null && rl(t),
                e.blockedOn = n,
                !1;
        t.shift()
    }
    return !0
}
function na(e, t, n) {
    vi(e) && n.delete(t)
}
function wf() {
    ds = !1,
        Ft !== null && vi(Ft) && (Ft = null),
        Pt !== null && vi(Pt) && (Pt = null),
        Rt !== null && vi(Rt) && (Rt = null),
        Cr.forEach(na),
        _r.forEach(na)
}
function rr(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
        ds || (ds = !0,
            Ye.unstable_scheduleCallback(Ye.unstable_NormalPriority, wf)))
}
function Ir(e) {
    function t(o) {
        return rr(o, e)
    }
    if (0 < ti.length) {
        rr(ti[0], e);
        for (var n = 1; n < ti.length; n++) {
            var r = ti[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Ft !== null && rr(Ft, e),
        Pt !== null && rr(Pt, e),
        Rt !== null && rr(Rt, e),
        Cr.forEach(t),
        _r.forEach(t),
        n = 0; n < Tt.length; n++)
        r = Tt[n],
            r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Tt.length && (n = Tt[0],
        n.blockedOn === null);)
        Qc(n),
            n.blockedOn === null && Tt.shift()
}
var Nn = zt.ReactCurrentBatchConfig
    , Fi = !0;
function zf(e, t, n, r) {
    var o = re
        , s = Nn.transition;
    Nn.transition = null;
    try {
        re = 1,
            il(e, t, n, r)
    } finally {
        re = o,
            Nn.transition = s
    }
}
function Cf(e, t, n, r) {
    var o = re
        , s = Nn.transition;
    Nn.transition = null;
    try {
        re = 4,
            il(e, t, n, r)
    } finally {
        re = o,
            Nn.transition = s
    }
}
function il(e, t, n, r) {
    if (Fi) {
        var o = fs(e, t, n, r);
        if (o === null)
            $o(e, t, r, Pi, n),
                ta(e, r);
        else if (bf(o, e, t, n, r))
            r.stopPropagation();
        else if (ta(e, r),
            t & 4 && -1 < Sf.indexOf(e)) {
            for (; o !== null;) {
                var s = Hr(o);
                if (s !== null && qc(s),
                    s = fs(e, t, n, r),
                    s === null && $o(e, t, r, Pi, n),
                    s === o)
                    break;
                o = s
            }
            o !== null && r.stopPropagation()
        } else
            $o(e, t, r, null, n)
    }
}
var Pi = null;
function fs(e, t, n, r) {
    if (Pi = null,
        e = el(r),
        e = tn(e),
        e !== null)
        if (t = hn(e),
            t === null)
            e = null;
        else if (n = t.tag,
            n === 13) {
            if (e = Wc(t),
                e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return Pi = e,
        null
}
function Gc(e) {
    switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (pf()) {
                case tl:
                    return 1;
                case Oc:
                    return 4;
                case Li:
                case hf:
                    return 16;
                case Hc:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var Mt = null
    , ol = null
    , ki = null;
function Zc() {
    if (ki)
        return ki;
    var e, t = ol, n = t.length, r, o = "value" in Mt ? Mt.value : Mt.textContent, s = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++)
        ;
    var l = n - e;
    for (r = 1; r <= l && t[n - r] === o[s - r]; r++)
        ;
    return ki = o.slice(e, 1 < r ? 1 - r : void 0)
}
function ji(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
}
function ni() {
    return !0
}
function ra() {
    return !1
}
function Ke(e) {
    function t(n, r, o, s, l) {
        this._reactName = n,
            this._targetInst = o,
            this.type = r,
            this.nativeEvent = s,
            this.target = l,
            this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
                this[a] = n ? n(s) : s[a]);
        return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? ni : ra,
            this.isPropagationStopped = ra,
            this
    }
    return pe(t.prototype, {
        preventDefault: function () {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                this.isDefaultPrevented = ni)
        },
        stopPropagation: function () {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                this.isPropagationStopped = ni)
        },
        persist: function () { },
        isPersistent: ni
    }),
        t
}
var Zn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, sl = Ke(Zn), Or = pe({}, Zn, {
    view: 0,
    detail: 0
}), _f = Ke(Or), wo, zo, ir, no = pe({}, Or, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ll,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function (e) {
        return "movementX" in e ? e.movementX : (e !== ir && (ir && e.type === "mousemove" ? (wo = e.screenX - ir.screenX,
            zo = e.screenY - ir.screenY) : zo = wo = 0,
            ir = e),
            wo)
    },
    movementY: function (e) {
        return "movementY" in e ? e.movementY : zo
    }
}), ia = Ke(no), If = pe({}, no, {
    dataTransfer: 0
}), Tf = Ke(If), Ef = pe({}, Or, {
    relatedTarget: 0
}), Co = Ke(Ef), Mf = pe({}, Zn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Lf = Ke(Mf), $f = pe({}, Zn, {
    clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData
    }
}), Ff = Ke($f), Pf = pe({}, Zn, {
    data: 0
}), oa = Ke(Pf), Rf = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, Nf = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, Wf = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function Bf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wf[e]) ? !!t[e] : !1
}
function ll() {
    return Bf
}
var Df = pe({}, Or, {
    key: function (e) {
        if (e.key) {
            var t = Rf[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = ji(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Nf[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ll,
    charCode: function (e) {
        return e.type === "keypress" ? ji(e) : 0
    },
    keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function (e) {
        return e.type === "keypress" ? ji(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
    , Af = Ke(Df)
    , Of = pe({}, no, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
    , sa = Ke(Of)
    , Hf = pe({}, Or, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: ll
    })
    , Uf = Ke(Hf)
    , Yf = pe({}, Zn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
    , qf = Ke(Yf)
    , Kf = pe({}, no, {
        deltaX: function (e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function (e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
    , Xf = Ke(Kf)
    , Vf = [9, 13, 27, 32]
    , al = jt && "CompositionEvent" in window
    , hr = null;
jt && "documentMode" in document && (hr = document.documentMode);
var Qf = jt && "TextEvent" in window && !hr
    , Jc = jt && (!al || hr && 8 < hr && 11 >= hr)
    , la = " "
    , aa = !1;
function eu(e, t) {
    switch (e) {
        case "keyup":
            return Vf.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}
function tu(e) {
    return e = e.detail,
        typeof e == "object" && "data" in e ? e.data : null
}
var wn = !1;
function Gf(e, t) {
    switch (e) {
        case "compositionend":
            return tu(t);
        case "keypress":
            return t.which !== 32 ? null : (aa = !0,
                la);
        case "textInput":
            return e = t.data,
                e === la && aa ? null : e;
        default:
            return null
    }
}
function Zf(e, t) {
    if (wn)
        return e === "compositionend" || !al && eu(e, t) ? (e = Zc(),
            ki = ol = Mt = null,
            wn = !1,
            e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Jc && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var Jf = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function ca(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Jf[e.type] : t === "textarea"
}
function nu(e, t, n, r) {
    $c(r),
        t = Ri(t, "onChange"),
        0 < t.length && (n = new sl("onChange", "change", null, n, r),
            e.push({
                event: n,
                listeners: t
            }))
}
var mr = null
    , Tr = null;
function ep(e) {
    pu(e, 0)
}
function ro(e) {
    var t = _n(e);
    if (Cc(t))
        return e
}
function tp(e, t) {
    if (e === "change")
        return t
}
var ru = !1;
if (jt) {
    var _o;
    if (jt) {
        var Io = "oninput" in document;
        if (!Io) {
            var ua = document.createElement("div");
            ua.setAttribute("oninput", "return;"),
                Io = typeof ua.oninput == "function"
        }
        _o = Io
    } else
        _o = !1;
    ru = _o && (!document.documentMode || 9 < document.documentMode)
}
function da() {
    mr && (mr.detachEvent("onpropertychange", iu),
        Tr = mr = null)
}
function iu(e) {
    if (e.propertyName === "value" && ro(Tr)) {
        var t = [];
        nu(t, Tr, e, el(e)),
            Nc(ep, t)
    }
}
function np(e, t, n) {
    e === "focusin" ? (da(),
        mr = t,
        Tr = n,
        mr.attachEvent("onpropertychange", iu)) : e === "focusout" && da()
}
function rp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return ro(Tr)
}
function ip(e, t) {
    if (e === "click")
        return ro(t)
}
function op(e, t) {
    if (e === "input" || e === "change")
        return ro(t)
}
function sp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var lt = typeof Object.is == "function" ? Object.is : sp;
function Er(e, t) {
    if (lt(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
        , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var o = n[r];
        if (!Xo.call(t, o) || !lt(e[o], t[o]))
            return !1
    }
    return !0
}
function fa(e) {
    for (; e && e.firstChild;)
        e = e.firstChild;
    return e
}
function pa(e, t) {
    var n = fa(e);
    e = 0;
    for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
                e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = fa(n)
    }
}
function ou(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ou(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function su() {
    for (var e = window, t = Ti(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = Ti(e.document)
    }
    return t
}
function cl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function lp(e) {
    var t = su()
        , n = e.focusedElem
        , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && ou(n.ownerDocument.documentElement, n)) {
        if (r !== null && cl(n)) {
            if (t = r.start,
                e = r.end,
                e === void 0 && (e = t),
                "selectionStart" in n)
                n.selectionStart = t,
                    n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
                e.getSelection) {
                e = e.getSelection();
                var o = n.textContent.length
                    , s = Math.min(r.start, o);
                r = r.end === void 0 ? s : Math.min(r.end, o),
                    !e.extend && s > r && (o = r,
                        r = s,
                        s = o),
                    o = pa(n, s);
                var l = pa(n, r);
                o && l && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(),
                    t.setStart(o.node, o.offset),
                    e.removeAllRanges(),
                    s > r ? (e.addRange(t),
                        e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset),
                            e.addRange(t)))
            }
        }
        for (t = [],
            e = n; e = e.parentNode;)
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
            n = 0; n < t.length; n++)
            e = t[n],
                e.element.scrollLeft = e.left,
                e.element.scrollTop = e.top
    }
}
var ap = jt && "documentMode" in document && 11 >= document.documentMode
    , zn = null
    , ps = null
    , gr = null
    , hs = !1;
function ha(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    hs || zn == null || zn !== Ti(r) || (r = zn,
        "selectionStart" in r && cl(r) ? r = {
            start: r.selectionStart,
            end: r.selectionEnd
        } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
            r = {
                anchorNode: r.anchorNode,
                anchorOffset: r.anchorOffset,
                focusNode: r.focusNode,
                focusOffset: r.focusOffset
            }),
        gr && Er(gr, r) || (gr = r,
            r = Ri(ps, "onSelect"),
            0 < r.length && (t = new sl("onSelect", "select", null, t, n),
                e.push({
                    event: t,
                    listeners: r
                }),
                t.target = zn)))
}
function ri(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
        n["Webkit" + e] = "webkit" + t,
        n["Moz" + e] = "moz" + t,
        n
}
var Cn = {
    animationend: ri("Animation", "AnimationEnd"),
    animationiteration: ri("Animation", "AnimationIteration"),
    animationstart: ri("Animation", "AnimationStart"),
    transitionend: ri("Transition", "TransitionEnd")
}
    , To = {}
    , lu = {};
jt && (lu = document.createElement("div").style,
    "AnimationEvent" in window || (delete Cn.animationend.animation,
        delete Cn.animationiteration.animation,
        delete Cn.animationstart.animation),
    "TransitionEvent" in window || delete Cn.transitionend.transition);
function io(e) {
    if (To[e])
        return To[e];
    if (!Cn[e])
        return e;
    var t = Cn[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in lu)
            return To[e] = t[n];
    return e
}
var au = io("animationend")
    , cu = io("animationiteration")
    , uu = io("animationstart")
    , du = io("transitionend")
    , fu = new Map
    , ma = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function qt(e, t) {
    fu.set(e, t),
        pn(t, [e])
}
for (var Eo = 0; Eo < ma.length; Eo++) {
    var Mo = ma[Eo]
        , cp = Mo.toLowerCase()
        , up = Mo[0].toUpperCase() + Mo.slice(1);
    qt(cp, "on" + up)
}
qt(au, "onAnimationEnd");
qt(cu, "onAnimationIteration");
qt(uu, "onAnimationStart");
qt("dblclick", "onDoubleClick");
qt("focusin", "onFocus");
qt("focusout", "onBlur");
qt(du, "onTransitionEnd");
Hn("onMouseEnter", ["mouseout", "mouseover"]);
Hn("onMouseLeave", ["mouseout", "mouseover"]);
Hn("onPointerEnter", ["pointerout", "pointerover"]);
Hn("onPointerLeave", ["pointerout", "pointerover"]);
pn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
pn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
pn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
pn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
pn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
pn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var dr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
    , dp = new Set("cancel close invalid load scroll toggle".split(" ").concat(dr));
function ga(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
        cf(r, t, void 0, e),
        e.currentTarget = null
}
function pu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
            , o = r.event;
        r = r.listeners;
        e: {
            var s = void 0;
            if (t)
                for (var l = r.length - 1; 0 <= l; l--) {
                    var a = r[l]
                        , c = a.instance
                        , u = a.currentTarget;
                    if (a = a.listener,
                        c !== s && o.isPropagationStopped())
                        break e;
                    ga(o, a, u),
                        s = c
                }
            else
                for (l = 0; l < r.length; l++) {
                    if (a = r[l],
                        c = a.instance,
                        u = a.currentTarget,
                        a = a.listener,
                        c !== s && o.isPropagationStopped())
                        break e;
                    ga(o, a, u),
                        s = c
                }
        }
    }
    if (Mi)
        throw e = cs,
        Mi = !1,
        cs = null,
        e
}
function le(e, t) {
    var n = t[vs];
    n === void 0 && (n = t[vs] = new Set);
    var r = e + "__bubble";
    n.has(r) || (hu(t, e, 2, !1),
        n.add(r))
}
function Lo(e, t, n) {
    var r = 0;
    t && (r |= 4),
        hu(n, e, r, t)
}
var ii = "_reactListening" + Math.random().toString(36).slice(2);
function Mr(e) {
    if (!e[ii]) {
        e[ii] = !0,
            jc.forEach(function (n) {
                n !== "selectionchange" && (dp.has(n) || Lo(n, !1, e),
                    Lo(n, !0, e))
            });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[ii] || (t[ii] = !0,
            Lo("selectionchange", !1, t))
    }
}
function hu(e, t, n, r) {
    switch (Gc(t)) {
        case 1:
            var o = zf;
            break;
        case 4:
            o = Cf;
            break;
        default:
            o = il
    }
    n = o.bind(null, t, n, e),
        o = void 0,
        !as || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0),
        r ? o !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: o
        }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
            passive: o
        }) : e.addEventListener(t, n, !1)
}
function $o(e, t, n, r, o) {
    var s = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ;) {
            if (r === null)
                return;
            var l = r.tag;
            if (l === 3 || l === 4) {
                var a = r.stateNode.containerInfo;
                if (a === o || a.nodeType === 8 && a.parentNode === o)
                    break;
                if (l === 4)
                    for (l = r.return; l !== null;) {
                        var c = l.tag;
                        if ((c === 3 || c === 4) && (c = l.stateNode.containerInfo,
                            c === o || c.nodeType === 8 && c.parentNode === o))
                            return;
                        l = l.return
                    }
                for (; a !== null;) {
                    if (l = tn(a),
                        l === null)
                        return;
                    if (c = l.tag,
                        c === 5 || c === 6) {
                        r = s = l;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    Nc(function () {
        var u = s
            , h = el(n)
            , g = [];
        e: {
            var f = fu.get(e);
            if (f !== void 0) {
                var x = sl
                    , y = e;
                switch (e) {
                    case "keypress":
                        if (ji(n) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        x = Af;
                        break;
                    case "focusin":
                        y = "focus",
                            x = Co;
                        break;
                    case "focusout":
                        y = "blur",
                            x = Co;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        x = Co;
                        break;
                    case "click":
                        if (n.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        x = ia;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        x = Tf;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        x = Uf;
                        break;
                    case au:
                    case cu:
                    case uu:
                        x = Lf;
                        break;
                    case du:
                        x = qf;
                        break;
                    case "scroll":
                        x = _f;
                        break;
                    case "wheel":
                        x = Xf;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        x = Ff;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        x = sa
                }
                var S = (t & 4) !== 0
                    , b = !S && e === "scroll"
                    , p = S ? f !== null ? f + "Capture" : null : f;
                S = [];
                for (var d = u, m; d !== null;) {
                    m = d;
                    var v = m.stateNode;
                    if (m.tag === 5 && v !== null && (m = v,
                        p !== null && (v = zr(d, p),
                            v != null && S.push(Lr(d, v, m)))),
                        b)
                        break;
                    d = d.return
                }
                0 < S.length && (f = new x(f, y, null, n, h),
                    g.push({
                        event: f,
                        listeners: S
                    }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover",
                    x = e === "mouseout" || e === "pointerout",
                    f && n !== ss && (y = n.relatedTarget || n.fromElement) && (tn(y) || y[St]))
                    break e;
                if ((x || f) && (f = h.window === h ? h : (f = h.ownerDocument) ? f.defaultView || f.parentWindow : window,
                    x ? (y = n.relatedTarget || n.toElement,
                        x = u,
                        y = y ? tn(y) : null,
                        y !== null && (b = hn(y),
                            y !== b || y.tag !== 5 && y.tag !== 6) && (y = null)) : (x = null,
                                y = u),
                    x !== y)) {
                    if (S = ia,
                        v = "onMouseLeave",
                        p = "onMouseEnter",
                        d = "mouse",
                        (e === "pointerout" || e === "pointerover") && (S = sa,
                            v = "onPointerLeave",
                            p = "onPointerEnter",
                            d = "pointer"),
                        b = x == null ? f : _n(x),
                        m = y == null ? f : _n(y),
                        f = new S(v, d + "leave", x, n, h),
                        f.target = b,
                        f.relatedTarget = m,
                        v = null,
                        tn(h) === u && (S = new S(p, d + "enter", y, n, h),
                            S.target = m,
                            S.relatedTarget = b,
                            v = S),
                        b = v,
                        x && y)
                        t: {
                            for (S = x,
                                p = y,
                                d = 0,
                                m = S; m; m = xn(m))
                                d++;
                            for (m = 0,
                                v = p; v; v = xn(v))
                                m++;
                            for (; 0 < d - m;)
                                S = xn(S),
                                    d--;
                            for (; 0 < m - d;)
                                p = xn(p),
                                    m--;
                            for (; d--;) {
                                if (S === p || p !== null && S === p.alternate)
                                    break t;
                                S = xn(S),
                                    p = xn(p)
                            }
                            S = null
                        }
                    else
                        S = null;
                    x !== null && ya(g, f, x, S, !1),
                        y !== null && b !== null && ya(g, b, y, S, !0)
                }
            }
            e: {
                if (f = u ? _n(u) : window,
                    x = f.nodeName && f.nodeName.toLowerCase(),
                    x === "select" || x === "input" && f.type === "file")
                    var k = tp;
                else if (ca(f))
                    if (ru)
                        k = op;
                    else {
                        k = rp;
                        var j = np
                    }
                else
                    (x = f.nodeName) && x.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (k = ip);
                if (k && (k = k(e, u))) {
                    nu(g, k, n, h);
                    break e
                }
                j && j(e, f, u),
                    e === "focusout" && (j = f._wrapperState) && j.controlled && f.type === "number" && ts(f, "number", f.value)
            }
            switch (j = u ? _n(u) : window,
            e) {
                case "focusin":
                    (ca(j) || j.contentEditable === "true") && (zn = j,
                        ps = u,
                        gr = null);
                    break;
                case "focusout":
                    gr = ps = zn = null;
                    break;
                case "mousedown":
                    hs = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    hs = !1,
                        ha(g, n, h);
                    break;
                case "selectionchange":
                    if (ap)
                        break;
                case "keydown":
                case "keyup":
                    ha(g, n, h)
            }
            var C;
            if (al)
                e: {
                    switch (e) {
                        case "compositionstart":
                            var _ = "onCompositionStart";
                            break e;
                        case "compositionend":
                            _ = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            _ = "onCompositionUpdate";
                            break e
                    }
                    _ = void 0
                }
            else
                wn ? eu(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
            _ && (Jc && n.locale !== "ko" && (wn || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && wn && (C = Zc()) : (Mt = h,
                ol = "value" in Mt ? Mt.value : Mt.textContent,
                wn = !0)),
                j = Ri(u, _),
                0 < j.length && (_ = new oa(_, e, null, n, h),
                    g.push({
                        event: _,
                        listeners: j
                    }),
                    C ? _.data = C : (C = tu(n),
                        C !== null && (_.data = C)))),
                (C = Qf ? Gf(e, n) : Zf(e, n)) && (u = Ri(u, "onBeforeInput"),
                    0 < u.length && (h = new oa("onBeforeInput", "beforeinput", null, n, h),
                        g.push({
                            event: h,
                            listeners: u
                        }),
                        h.data = C))
        }
        pu(g, t)
    })
}
function Lr(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function Ri(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
        var o = e
            , s = o.stateNode;
        o.tag === 5 && s !== null && (o = s,
            s = zr(e, n),
            s != null && r.unshift(Lr(e, s, o)),
            s = zr(e, t),
            s != null && r.push(Lr(e, s, o))),
            e = e.return
    }
    return r
}
function xn(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function ya(e, t, n, r, o) {
    for (var s = t._reactName, l = []; n !== null && n !== r;) {
        var a = n
            , c = a.alternate
            , u = a.stateNode;
        if (c !== null && c === r)
            break;
        a.tag === 5 && u !== null && (a = u,
            o ? (c = zr(n, s),
                c != null && l.unshift(Lr(n, c, a))) : o || (c = zr(n, s),
                    c != null && l.push(Lr(n, c, a)))),
            n = n.return
    }
    l.length !== 0 && e.push({
        event: t,
        listeners: l
    })
}
var fp = /\r\n?/g
    , pp = /\u0000|\uFFFD/g;
function xa(e) {
    return (typeof e == "string" ? e : "" + e).replace(fp, `
`).replace(pp, "")
}
function oi(e, t, n) {
    if (t = xa(t),
        xa(e) !== t && n)
        throw Error($(425))
}
function Ni() { }
var ms = null
    , gs = null;
function ys(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var xs = typeof setTimeout == "function" ? setTimeout : void 0
    , hp = typeof clearTimeout == "function" ? clearTimeout : void 0
    , va = typeof Promise == "function" ? Promise : void 0
    , mp = typeof queueMicrotask == "function" ? queueMicrotask : typeof va < "u" ? function (e) {
        return va.resolve(null).then(e).catch(gp)
    }
        : xs;
function gp(e) {
    setTimeout(function () {
        throw e
    })
}
function Fo(e, t) {
    var n = t
        , r = 0;
    do {
        var o = n.nextSibling;
        if (e.removeChild(n),
            o && o.nodeType === 8)
            if (n = o.data,
                n === "/$") {
                if (r === 0) {
                    e.removeChild(o),
                        Ir(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = o
    } while (n);
    Ir(t)
}
function Nt(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
                t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function ka(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Jn = Math.random().toString(36).slice(2)
    , ut = "__reactFiber$" + Jn
    , $r = "__reactProps$" + Jn
    , St = "__reactContainer$" + Jn
    , vs = "__reactEvents$" + Jn
    , yp = "__reactListeners$" + Jn
    , xp = "__reactHandles$" + Jn;
function tn(e) {
    var t = e[ut];
    if (t)
        return t;
    for (var n = e.parentNode; n;) {
        if (t = n[St] || n[ut]) {
            if (n = t.alternate,
                t.child !== null || n !== null && n.child !== null)
                for (e = ka(e); e !== null;) {
                    if (n = e[ut])
                        return n;
                    e = ka(e)
                }
            return t
        }
        e = n,
            n = e.parentNode
    }
    return null
}
function Hr(e) {
    return e = e[ut] || e[St],
        !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function _n(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error($(33))
}
function oo(e) {
    return e[$r] || null
}
var ks = []
    , In = -1;
function Kt(e) {
    return {
        current: e
    }
}
function ae(e) {
    0 > In || (e.current = ks[In],
        ks[In] = null,
        In--)
}
function se(e, t) {
    In++,
        ks[In] = e.current,
        e.current = t
}
var Ut = {}
    , Me = Kt(Ut)
    , We = Kt(!1)
    , ln = Ut;
function Un(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return Ut;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var o = {}, s;
    for (s in n)
        o[s] = t[s];
    return r && (e = e.stateNode,
        e.__reactInternalMemoizedUnmaskedChildContext = t,
        e.__reactInternalMemoizedMaskedChildContext = o),
        o
}
function Be(e) {
    return e = e.childContextTypes,
        e != null
}
function Wi() {
    ae(We),
        ae(Me)
}
function ja(e, t, n) {
    if (Me.current !== Ut)
        throw Error($(168));
    se(Me, t),
        se(We, n)
}
function mu(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
        typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var o in r)
        if (!(o in t))
            throw Error($(108, tf(e) || "Unknown", o));
    return pe({}, n, r)
}
function Bi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Ut,
        ln = Me.current,
        se(Me, e),
        se(We, We.current),
        !0
}
function Sa(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error($(169));
    n ? (e = mu(e, t, ln),
        r.__reactInternalMemoizedMergedChildContext = e,
        ae(We),
        ae(Me),
        se(Me, e)) : ae(We),
        se(We, n)
}
var gt = null
    , so = !1
    , Po = !1;
function gu(e) {
    gt === null ? gt = [e] : gt.push(e)
}
function vp(e) {
    so = !0,
        gu(e)
}
function Xt() {
    if (!Po && gt !== null) {
        Po = !0;
        var e = 0
            , t = re;
        try {
            var n = gt;
            for (re = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            gt = null,
                so = !1
        } catch (o) {
            throw gt !== null && (gt = gt.slice(e + 1)),
            Ac(tl, Xt),
            o
        } finally {
            re = t,
                Po = !1
        }
    }
    return null
}
var Tn = []
    , En = 0
    , Di = null
    , Ai = 0
    , Xe = []
    , Ve = 0
    , an = null
    , xt = 1
    , vt = "";
function Jt(e, t) {
    Tn[En++] = Ai,
        Tn[En++] = Di,
        Di = e,
        Ai = t
}
function yu(e, t, n) {
    Xe[Ve++] = xt,
        Xe[Ve++] = vt,
        Xe[Ve++] = an,
        an = e;
    var r = xt;
    e = vt;
    var o = 32 - ot(r) - 1;
    r &= ~(1 << o),
        n += 1;
    var s = 32 - ot(t) + o;
    if (30 < s) {
        var l = o - o % 5;
        s = (r & (1 << l) - 1).toString(32),
            r >>= l,
            o -= l,
            xt = 1 << 32 - ot(t) + o | n << o | r,
            vt = s + e
    } else
        xt = 1 << s | n << o | r,
            vt = e
}
function ul(e) {
    e.return !== null && (Jt(e, 1),
        yu(e, 1, 0))
}
function dl(e) {
    for (; e === Di;)
        Di = Tn[--En],
            Tn[En] = null,
            Ai = Tn[--En],
            Tn[En] = null;
    for (; e === an;)
        an = Xe[--Ve],
            Xe[Ve] = null,
            vt = Xe[--Ve],
            Xe[Ve] = null,
            xt = Xe[--Ve],
            Xe[Ve] = null
}
var Ue = null
    , Oe = null
    , ce = !1
    , it = null;
function xu(e, t) {
    var n = Qe(5, null, null, 0);
    n.elementType = "DELETED",
        n.stateNode = t,
        n.return = e,
        t = e.deletions,
        t === null ? (e.deletions = [n],
            e.flags |= 16) : t.push(n)
}
function ba(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
                t !== null ? (e.stateNode = t,
                    Ue = e,
                    Oe = Nt(t.firstChild),
                    !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
                t !== null ? (e.stateNode = t,
                    Ue = e,
                    Oe = null,
                    !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t,
                t !== null ? (n = an !== null ? {
                    id: xt,
                    overflow: vt
                } : null,
                    e.memoizedState = {
                        dehydrated: t,
                        treeContext: n,
                        retryLane: 1073741824
                    },
                    n = Qe(18, null, null, 0),
                    n.stateNode = t,
                    n.return = e,
                    e.child = n,
                    Ue = e,
                    Oe = null,
                    !0) : !1;
        default:
            return !1
    }
}
function js(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Ss(e) {
    if (ce) {
        var t = Oe;
        if (t) {
            var n = t;
            if (!ba(e, t)) {
                if (js(e))
                    throw Error($(418));
                t = Nt(n.nextSibling);
                var r = Ue;
                t && ba(e, t) ? xu(r, n) : (e.flags = e.flags & -4097 | 2,
                    ce = !1,
                    Ue = e)
            }
        } else {
            if (js(e))
                throw Error($(418));
            e.flags = e.flags & -4097 | 2,
                ce = !1,
                Ue = e
        }
    }
}
function wa(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;)
        e = e.return;
    Ue = e
}
function si(e) {
    if (e !== Ue)
        return !1;
    if (!ce)
        return wa(e),
            ce = !0,
            !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
        t = t !== "head" && t !== "body" && !ys(e.type, e.memoizedProps)),
        t && (t = Oe)) {
        if (js(e))
            throw vu(),
            Error($(418));
        for (; t;)
            xu(e, t),
                t = Nt(t.nextSibling)
    }
    if (wa(e),
        e.tag === 13) {
        if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
            throw Error($(317));
        e: {
            for (e = e.nextSibling,
                t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            Oe = Nt(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            Oe = null
        }
    } else
        Oe = Ue ? Nt(e.stateNode.nextSibling) : null;
    return !0
}
function vu() {
    for (var e = Oe; e;)
        e = Nt(e.nextSibling)
}
function Yn() {
    Oe = Ue = null,
        ce = !1
}
function fl(e) {
    it === null ? it = [e] : it.push(e)
}
var kp = zt.ReactCurrentBatchConfig;
function or(e, t, n) {
    if (e = n.ref,
        e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
                n) {
                if (n.tag !== 1)
                    throw Error($(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error($(147, e));
            var o = r
                , s = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function (l) {
                var a = o.refs;
                l === null ? delete a[s] : a[s] = l
            }
                ,
                t._stringRef = s,
                t)
        }
        if (typeof e != "string")
            throw Error($(284));
        if (!n._owner)
            throw Error($(290, e))
    }
    return e
}
function li(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error($(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function za(e) {
    var t = e._init;
    return t(e._payload)
}
function ku(e) {
    function t(p, d) {
        if (e) {
            var m = p.deletions;
            m === null ? (p.deletions = [d],
                p.flags |= 16) : m.push(d)
        }
    }
    function n(p, d) {
        if (!e)
            return null;
        for (; d !== null;)
            t(p, d),
                d = d.sibling;
        return null
    }
    function r(p, d) {
        for (p = new Map; d !== null;)
            d.key !== null ? p.set(d.key, d) : p.set(d.index, d),
                d = d.sibling;
        return p
    }
    function o(p, d) {
        return p = At(p, d),
            p.index = 0,
            p.sibling = null,
            p
    }
    function s(p, d, m) {
        return p.index = m,
            e ? (m = p.alternate,
                m !== null ? (m = m.index,
                    m < d ? (p.flags |= 2,
                        d) : m) : (p.flags |= 2,
                            d)) : (p.flags |= 1048576,
                                d)
    }
    function l(p) {
        return e && p.alternate === null && (p.flags |= 2),
            p
    }
    function a(p, d, m, v) {
        return d === null || d.tag !== 6 ? (d = Oo(m, p.mode, v),
            d.return = p,
            d) : (d = o(d, m),
                d.return = p,
                d)
    }
    function c(p, d, m, v) {
        var k = m.type;
        return k === bn ? h(p, d, m.props.children, v, m.key) : d !== null && (d.elementType === k || typeof k == "object" && k !== null && k.$$typeof === _t && za(k) === d.type) ? (v = o(d, m.props),
            v.ref = or(p, d, m),
            v.return = p,
            v) : (v = Ii(m.type, m.key, m.props, null, p.mode, v),
                v.ref = or(p, d, m),
                v.return = p,
                v)
    }
    function u(p, d, m, v) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== m.containerInfo || d.stateNode.implementation !== m.implementation ? (d = Ho(m, p.mode, v),
            d.return = p,
            d) : (d = o(d, m.children || []),
                d.return = p,
                d)
    }
    function h(p, d, m, v, k) {
        return d === null || d.tag !== 7 ? (d = sn(m, p.mode, v, k),
            d.return = p,
            d) : (d = o(d, m),
                d.return = p,
                d)
    }
    function g(p, d, m) {
        if (typeof d == "string" && d !== "" || typeof d == "number")
            return d = Oo("" + d, p.mode, m),
                d.return = p,
                d;
        if (typeof d == "object" && d !== null) {
            switch (d.$$typeof) {
                case Qr:
                    return m = Ii(d.type, d.key, d.props, null, p.mode, m),
                        m.ref = or(p, null, d),
                        m.return = p,
                        m;
                case Sn:
                    return d = Ho(d, p.mode, m),
                        d.return = p,
                        d;
                case _t:
                    var v = d._init;
                    return g(p, v(d._payload), m)
            }
            if (cr(d) || er(d))
                return d = sn(d, p.mode, m, null),
                    d.return = p,
                    d;
            li(p, d)
        }
        return null
    }
    function f(p, d, m, v) {
        var k = d !== null ? d.key : null;
        if (typeof m == "string" && m !== "" || typeof m == "number")
            return k !== null ? null : a(p, d, "" + m, v);
        if (typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
                case Qr:
                    return m.key === k ? c(p, d, m, v) : null;
                case Sn:
                    return m.key === k ? u(p, d, m, v) : null;
                case _t:
                    return k = m._init,
                        f(p, d, k(m._payload), v)
            }
            if (cr(m) || er(m))
                return k !== null ? null : h(p, d, m, v, null);
            li(p, m)
        }
        return null
    }
    function x(p, d, m, v, k) {
        if (typeof v == "string" && v !== "" || typeof v == "number")
            return p = p.get(m) || null,
                a(d, p, "" + v, k);
        if (typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
                case Qr:
                    return p = p.get(v.key === null ? m : v.key) || null,
                        c(d, p, v, k);
                case Sn:
                    return p = p.get(v.key === null ? m : v.key) || null,
                        u(d, p, v, k);
                case _t:
                    var j = v._init;
                    return x(p, d, m, j(v._payload), k)
            }
            if (cr(v) || er(v))
                return p = p.get(m) || null,
                    h(d, p, v, k, null);
            li(d, v)
        }
        return null
    }
    function y(p, d, m, v) {
        for (var k = null, j = null, C = d, _ = d = 0, F = null; C !== null && _ < m.length; _++) {
            C.index > _ ? (F = C,
                C = null) : F = C.sibling;
            var T = f(p, C, m[_], v);
            if (T === null) {
                C === null && (C = F);
                break
            }
            e && C && T.alternate === null && t(p, C),
                d = s(T, d, _),
                j === null ? k = T : j.sibling = T,
                j = T,
                C = F
        }
        if (_ === m.length)
            return n(p, C),
                ce && Jt(p, _),
                k;
        if (C === null) {
            for (; _ < m.length; _++)
                C = g(p, m[_], v),
                    C !== null && (d = s(C, d, _),
                        j === null ? k = C : j.sibling = C,
                        j = C);
            return ce && Jt(p, _),
                k
        }
        for (C = r(p, C); _ < m.length; _++)
            F = x(C, p, _, m[_], v),
                F !== null && (e && F.alternate !== null && C.delete(F.key === null ? _ : F.key),
                    d = s(F, d, _),
                    j === null ? k = F : j.sibling = F,
                    j = F);
        return e && C.forEach(function (z) {
            return t(p, z)
        }),
            ce && Jt(p, _),
            k
    }
    function S(p, d, m, v) {
        var k = er(m);
        if (typeof k != "function")
            throw Error($(150));
        if (m = k.call(m),
            m == null)
            throw Error($(151));
        for (var j = k = null, C = d, _ = d = 0, F = null, T = m.next(); C !== null && !T.done; _++,
            T = m.next()) {
            C.index > _ ? (F = C,
                C = null) : F = C.sibling;
            var z = f(p, C, T.value, v);
            if (z === null) {
                C === null && (C = F);
                break
            }
            e && C && z.alternate === null && t(p, C),
                d = s(z, d, _),
                j === null ? k = z : j.sibling = z,
                j = z,
                C = F
        }
        if (T.done)
            return n(p, C),
                ce && Jt(p, _),
                k;
        if (C === null) {
            for (; !T.done; _++,
                T = m.next())
                T = g(p, T.value, v),
                    T !== null && (d = s(T, d, _),
                        j === null ? k = T : j.sibling = T,
                        j = T);
            return ce && Jt(p, _),
                k
        }
        for (C = r(p, C); !T.done; _++,
            T = m.next())
            T = x(C, p, _, T.value, v),
                T !== null && (e && T.alternate !== null && C.delete(T.key === null ? _ : T.key),
                    d = s(T, d, _),
                    j === null ? k = T : j.sibling = T,
                    j = T);
        return e && C.forEach(function (R) {
            return t(p, R)
        }),
            ce && Jt(p, _),
            k
    }
    function b(p, d, m, v) {
        if (typeof m == "object" && m !== null && m.type === bn && m.key === null && (m = m.props.children),
            typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
                case Qr:
                    e: {
                        for (var k = m.key, j = d; j !== null;) {
                            if (j.key === k) {
                                if (k = m.type,
                                    k === bn) {
                                    if (j.tag === 7) {
                                        n(p, j.sibling),
                                            d = o(j, m.props.children),
                                            d.return = p,
                                            p = d;
                                        break e
                                    }
                                } else if (j.elementType === k || typeof k == "object" && k !== null && k.$$typeof === _t && za(k) === j.type) {
                                    n(p, j.sibling),
                                        d = o(j, m.props),
                                        d.ref = or(p, j, m),
                                        d.return = p,
                                        p = d;
                                    break e
                                }
                                n(p, j);
                                break
                            } else
                                t(p, j);
                            j = j.sibling
                        }
                        m.type === bn ? (d = sn(m.props.children, p.mode, v, m.key),
                            d.return = p,
                            p = d) : (v = Ii(m.type, m.key, m.props, null, p.mode, v),
                                v.ref = or(p, d, m),
                                v.return = p,
                                p = v)
                    }
                    return l(p);
                case Sn:
                    e: {
                        for (j = m.key; d !== null;) {
                            if (d.key === j)
                                if (d.tag === 4 && d.stateNode.containerInfo === m.containerInfo && d.stateNode.implementation === m.implementation) {
                                    n(p, d.sibling),
                                        d = o(d, m.children || []),
                                        d.return = p,
                                        p = d;
                                    break e
                                } else {
                                    n(p, d);
                                    break
                                }
                            else
                                t(p, d);
                            d = d.sibling
                        }
                        d = Ho(m, p.mode, v),
                            d.return = p,
                            p = d
                    }
                    return l(p);
                case _t:
                    return j = m._init,
                        b(p, d, j(m._payload), v)
            }
            if (cr(m))
                return y(p, d, m, v);
            if (er(m))
                return S(p, d, m, v);
            li(p, m)
        }
        return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m,
            d !== null && d.tag === 6 ? (n(p, d.sibling),
                d = o(d, m),
                d.return = p,
                p = d) : (n(p, d),
                    d = Oo(m, p.mode, v),
                    d.return = p,
                    p = d),
            l(p)) : n(p, d)
    }
    return b
}
var qn = ku(!0)
    , ju = ku(!1)
    , Oi = Kt(null)
    , Hi = null
    , Mn = null
    , pl = null;
function hl() {
    pl = Mn = Hi = null
}
function ml(e) {
    var t = Oi.current;
    ae(Oi),
        e._currentValue = t
}
function bs(e, t, n) {
    for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
            e === n)
            break;
        e = e.return
    }
}
function Wn(e, t) {
    Hi = e,
        pl = Mn = null,
        e = e.dependencies,
        e !== null && e.firstContext !== null && (e.lanes & t && (Ne = !0),
            e.firstContext = null)
}
function Ze(e) {
    var t = e._currentValue;
    if (pl !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
            Mn === null) {
            if (Hi === null)
                throw Error($(308));
            Mn = e,
                Hi.dependencies = {
                    lanes: 0,
                    firstContext: e
                }
        } else
            Mn = Mn.next = e;
    return t
}
var nn = null;
function gl(e) {
    nn === null ? nn = [e] : nn.push(e)
}
function Su(e, t, n, r) {
    var o = t.interleaved;
    return o === null ? (n.next = n,
        gl(t)) : (n.next = o.next,
            o.next = n),
        t.interleaved = n,
        bt(e, r)
}
function bt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
        n = e,
        e = e.return; e !== null;)
        e.childLanes |= t,
            n = e.alternate,
            n !== null && (n.childLanes |= t),
            n = e,
            e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var It = !1;
function yl(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function bu(e, t) {
    e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects
        })
}
function kt(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function Wt(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
        ee & 2) {
        var o = r.pending;
        return o === null ? t.next = t : (t.next = o.next,
            o.next = t),
            r.pending = t,
            bt(e, n)
    }
    return o = r.interleaved,
        o === null ? (t.next = t,
            gl(r)) : (t.next = o.next,
                o.next = t),
        r.interleaved = t,
        bt(e, n)
}
function Si(e, t, n) {
    if (t = t.updateQueue,
        t !== null && (t = t.shared,
            (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
            n |= r,
            t.lanes = n,
            nl(e, n)
    }
}
function Ca(e, t) {
    var n = e.updateQueue
        , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
        n === r)) {
        var o = null
            , s = null;
        if (n = n.firstBaseUpdate,
            n !== null) {
            do {
                var l = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                s === null ? o = s = l : s = s.next = l,
                    n = n.next
            } while (n !== null);
            s === null ? o = s = t : s = s.next = t
        } else
            o = s = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: o,
            lastBaseUpdate: s,
            shared: r.shared,
            effects: r.effects
        },
            e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
        e === null ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
}
function Ui(e, t, n, r) {
    var o = e.updateQueue;
    It = !1;
    var s = o.firstBaseUpdate
        , l = o.lastBaseUpdate
        , a = o.shared.pending;
    if (a !== null) {
        o.shared.pending = null;
        var c = a
            , u = c.next;
        c.next = null,
            l === null ? s = u : l.next = u,
            l = c;
        var h = e.alternate;
        h !== null && (h = h.updateQueue,
            a = h.lastBaseUpdate,
            a !== l && (a === null ? h.firstBaseUpdate = u : a.next = u,
                h.lastBaseUpdate = c))
    }
    if (s !== null) {
        var g = o.baseState;
        l = 0,
            h = u = c = null,
            a = s;
        do {
            var f = a.lane
                , x = a.eventTime;
            if ((r & f) === f) {
                h !== null && (h = h.next = {
                    eventTime: x,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var y = e
                        , S = a;
                    switch (f = t,
                    x = n,
                    S.tag) {
                        case 1:
                            if (y = S.payload,
                                typeof y == "function") {
                                g = y.call(x, g, f);
                                break e
                            }
                            g = y;
                            break e;
                        case 3:
                            y.flags = y.flags & -65537 | 128;
                        case 0:
                            if (y = S.payload,
                                f = typeof y == "function" ? y.call(x, g, f) : y,
                                f == null)
                                break e;
                            g = pe({}, g, f);
                            break e;
                        case 2:
                            It = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                    f = o.effects,
                    f === null ? o.effects = [a] : f.push(a))
            } else
                x = {
                    eventTime: x,
                    lane: f,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                    h === null ? (u = h = x,
                        c = g) : h = h.next = x,
                    l |= f;
            if (a = a.next,
                a === null) {
                if (a = o.shared.pending,
                    a === null)
                    break;
                f = a,
                    a = f.next,
                    f.next = null,
                    o.lastBaseUpdate = f,
                    o.shared.pending = null
            }
        } while (!0);
        if (h === null && (c = g),
            o.baseState = c,
            o.firstBaseUpdate = u,
            o.lastBaseUpdate = h,
            t = o.shared.interleaved,
            t !== null) {
            o = t;
            do
                l |= o.lane,
                    o = o.next;
            while (o !== t)
        } else
            s === null && (o.shared.lanes = 0);
        un |= l,
            e.lanes = l,
            e.memoizedState = g
    }
}
function _a(e, t, n) {
    if (e = t.effects,
        t.effects = null,
        e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
                , o = r.callback;
            if (o !== null) {
                if (r.callback = null,
                    r = n,
                    typeof o != "function")
                    throw Error($(191, o));
                o.call(r)
            }
        }
}
var Ur = {}
    , pt = Kt(Ur)
    , Fr = Kt(Ur)
    , Pr = Kt(Ur);
function rn(e) {
    if (e === Ur)
        throw Error($(174));
    return e
}
function xl(e, t) {
    switch (se(Pr, t),
    se(Fr, e),
    se(pt, Ur),
    e = t.nodeType,
    e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : rs(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t,
                t = e.namespaceURI || null,
                e = e.tagName,
                t = rs(t, e)
    }
    ae(pt),
        se(pt, t)
}
function Kn() {
    ae(pt),
        ae(Fr),
        ae(Pr)
}
function wu(e) {
    rn(Pr.current);
    var t = rn(pt.current)
        , n = rs(t, e.type);
    t !== n && (se(Fr, e),
        se(pt, n))
}
function vl(e) {
    Fr.current === e && (ae(pt),
        ae(Fr))
}
var de = Kt(0);
function Yi(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
                n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
                t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
            t = t.sibling
    }
    return null
}
var Ro = [];
function kl() {
    for (var e = 0; e < Ro.length; e++)
        Ro[e]._workInProgressVersionPrimary = null;
    Ro.length = 0
}
var bi = zt.ReactCurrentDispatcher
    , No = zt.ReactCurrentBatchConfig
    , cn = 0
    , fe = null
    , ke = null
    , Se = null
    , qi = !1
    , yr = !1
    , Rr = 0
    , jp = 0;
function Ie() {
    throw Error($(321))
}
function jl(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!lt(e[n], t[n]))
            return !1;
    return !0
}
function Sl(e, t, n, r, o, s) {
    if (cn = s,
        fe = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        bi.current = e === null || e.memoizedState === null ? zp : Cp,
        e = n(r, o),
        yr) {
        s = 0;
        do {
            if (yr = !1,
                Rr = 0,
                25 <= s)
                throw Error($(301));
            s += 1,
                Se = ke = null,
                t.updateQueue = null,
                bi.current = _p,
                e = n(r, o)
        } while (yr)
    }
    if (bi.current = Ki,
        t = ke !== null && ke.next !== null,
        cn = 0,
        Se = ke = fe = null,
        qi = !1,
        t)
        throw Error($(300));
    return e
}
function bl() {
    var e = Rr !== 0;
    return Rr = 0,
        e
}
function ct() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Se === null ? fe.memoizedState = Se = e : Se = Se.next = e,
        Se
}
function Je() {
    if (ke === null) {
        var e = fe.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = ke.next;
    var t = Se === null ? fe.memoizedState : Se.next;
    if (t !== null)
        Se = t,
            ke = e;
    else {
        if (e === null)
            throw Error($(310));
        ke = e,
            e = {
                memoizedState: ke.memoizedState,
                baseState: ke.baseState,
                baseQueue: ke.baseQueue,
                queue: ke.queue,
                next: null
            },
            Se === null ? fe.memoizedState = Se = e : Se = Se.next = e
    }
    return Se
}
function Nr(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Wo(e) {
    var t = Je()
        , n = t.queue;
    if (n === null)
        throw Error($(311));
    n.lastRenderedReducer = e;
    var r = ke
        , o = r.baseQueue
        , s = n.pending;
    if (s !== null) {
        if (o !== null) {
            var l = o.next;
            o.next = s.next,
                s.next = l
        }
        r.baseQueue = o = s,
            n.pending = null
    }
    if (o !== null) {
        s = o.next,
            r = r.baseState;
        var a = l = null
            , c = null
            , u = s;
        do {
            var h = u.lane;
            if ((cn & h) === h)
                c !== null && (c = c.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                    r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var g = {
                    lane: h,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                c === null ? (a = c = g,
                    l = r) : c = c.next = g,
                    fe.lanes |= h,
                    un |= h
            }
            u = u.next
        } while (u !== null && u !== s);
        c === null ? l = r : c.next = a,
            lt(r, t.memoizedState) || (Ne = !0),
            t.memoizedState = r,
            t.baseState = l,
            t.baseQueue = c,
            n.lastRenderedState = r
    }
    if (e = n.interleaved,
        e !== null) {
        o = e;
        do
            s = o.lane,
                fe.lanes |= s,
                un |= s,
                o = o.next;
        while (o !== e)
    } else
        o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function Bo(e) {
    var t = Je()
        , n = t.queue;
    if (n === null)
        throw Error($(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
        , o = n.pending
        , s = t.memoizedState;
    if (o !== null) {
        n.pending = null;
        var l = o = o.next;
        do
            s = e(s, l.action),
                l = l.next;
        while (l !== o);
        lt(s, t.memoizedState) || (Ne = !0),
            t.memoizedState = s,
            t.baseQueue === null && (t.baseState = s),
            n.lastRenderedState = s
    }
    return [s, r]
}
function zu() { }
function Cu(e, t) {
    var n = fe
        , r = Je()
        , o = t()
        , s = !lt(r.memoizedState, o);
    if (s && (r.memoizedState = o,
        Ne = !0),
        r = r.queue,
        wl(Tu.bind(null, n, r, e), [e]),
        r.getSnapshot !== t || s || Se !== null && Se.memoizedState.tag & 1) {
        if (n.flags |= 2048,
            Wr(9, Iu.bind(null, n, r, o, t), void 0, null),
            we === null)
            throw Error($(349));
        cn & 30 || _u(n, t, o)
    }
    return o
}
function _u(e, t, n) {
    e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: n
        },
        t = fe.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
            fe.updateQueue = t,
            t.stores = [e]) : (n = t.stores,
                n === null ? t.stores = [e] : n.push(e))
}
function Iu(e, t, n, r) {
    t.value = n,
        t.getSnapshot = r,
        Eu(t) && Mu(e)
}
function Tu(e, t, n) {
    return n(function () {
        Eu(t) && Mu(e)
    })
}
function Eu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !lt(e, n)
    } catch {
        return !0
    }
}
function Mu(e) {
    var t = bt(e, 1);
    t !== null && st(t, e, 1, -1)
}
function Ia(e) {
    var t = ct();
    return typeof e == "function" && (e = e()),
        t.memoizedState = t.baseState = e,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Nr,
            lastRenderedState: e
        },
        t.queue = e,
        e = e.dispatch = wp.bind(null, fe, e),
        [t.memoizedState, e]
}
function Wr(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
        t = fe.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
            fe.updateQueue = t,
            t.lastEffect = e.next = e) : (n = t.lastEffect,
                n === null ? t.lastEffect = e.next = e : (r = n.next,
                    n.next = e,
                    e.next = r,
                    t.lastEffect = e)),
        e
}
function Lu() {
    return Je().memoizedState
}
function wi(e, t, n, r) {
    var o = ct();
    fe.flags |= e,
        o.memoizedState = Wr(1 | t, n, void 0, r === void 0 ? null : r)
}
function lo(e, t, n, r) {
    var o = Je();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (ke !== null) {
        var l = ke.memoizedState;
        if (s = l.destroy,
            r !== null && jl(r, l.deps)) {
            o.memoizedState = Wr(t, n, s, r);
            return
        }
    }
    fe.flags |= e,
        o.memoizedState = Wr(1 | t, n, s, r)
}
function Ta(e, t) {
    return wi(8390656, 8, e, t)
}
function wl(e, t) {
    return lo(2048, 8, e, t)
}
function $u(e, t) {
    return lo(4, 2, e, t)
}
function Fu(e, t) {
    return lo(4, 4, e, t)
}
function Pu(e, t) {
    if (typeof t == "function")
        return e = e(),
            t(e),
            function () {
                t(null)
            }
            ;
    if (t != null)
        return e = e(),
            t.current = e,
            function () {
                t.current = null
            }
}
function Ru(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
        lo(4, 4, Pu.bind(null, t, e), n)
}
function zl() { }
function Nu(e, t) {
    var n = Je();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jl(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
        e)
}
function Wu(e, t) {
    var n = Je();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && jl(t, r[1]) ? r[0] : (e = e(),
        n.memoizedState = [e, t],
        e)
}
function Bu(e, t, n) {
    return cn & 21 ? (lt(n, t) || (n = Uc(),
        fe.lanes |= n,
        un |= n,
        e.baseState = !0),
        t) : (e.baseState && (e.baseState = !1,
            Ne = !0),
            e.memoizedState = n)
}
function Sp(e, t) {
    var n = re;
    re = n !== 0 && 4 > n ? n : 4,
        e(!0);
    var r = No.transition;
    No.transition = {};
    try {
        e(!1),
            t()
    } finally {
        re = n,
            No.transition = r
    }
}
function Du() {
    return Je().memoizedState
}
function bp(e, t, n) {
    var r = Dt(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
        Au(e))
        Ou(t, n);
    else if (n = Su(e, t, n, r),
        n !== null) {
        var o = $e();
        st(n, e, r, o),
            Hu(n, t, r)
    }
}
function wp(e, t, n) {
    var r = Dt(e)
        , o = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (Au(e))
        Ou(t, o);
    else {
        var s = e.alternate;
        if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer,
            s !== null))
            try {
                var l = t.lastRenderedState
                    , a = s(l, n);
                if (o.hasEagerState = !0,
                    o.eagerState = a,
                    lt(a, l)) {
                    var c = t.interleaved;
                    c === null ? (o.next = o,
                        gl(t)) : (o.next = c.next,
                            c.next = o),
                        t.interleaved = o;
                    return
                }
            } catch { } finally { }
        n = Su(e, t, o, r),
            n !== null && (o = $e(),
                st(n, e, r, o),
                Hu(n, t, r))
    }
}
function Au(e) {
    var t = e.alternate;
    return e === fe || t !== null && t === fe
}
function Ou(e, t) {
    yr = qi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
        n.next = t),
        e.pending = t
}
function Hu(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
            n |= r,
            t.lanes = n,
            nl(e, n)
    }
}
var Ki = {
    readContext: Ze,
    useCallback: Ie,
    useContext: Ie,
    useEffect: Ie,
    useImperativeHandle: Ie,
    useInsertionEffect: Ie,
    useLayoutEffect: Ie,
    useMemo: Ie,
    useReducer: Ie,
    useRef: Ie,
    useState: Ie,
    useDebugValue: Ie,
    useDeferredValue: Ie,
    useTransition: Ie,
    useMutableSource: Ie,
    useSyncExternalStore: Ie,
    useId: Ie,
    unstable_isNewReconciler: !1
}
    , zp = {
        readContext: Ze,
        useCallback: function (e, t) {
            return ct().memoizedState = [e, t === void 0 ? null : t],
                e
        },
        useContext: Ze,
        useEffect: Ta,
        useImperativeHandle: function (e, t, n) {
            return n = n != null ? n.concat([e]) : null,
                wi(4194308, 4, Pu.bind(null, t, e), n)
        },
        useLayoutEffect: function (e, t) {
            return wi(4194308, 4, e, t)
        },
        useInsertionEffect: function (e, t) {
            return wi(4, 2, e, t)
        },
        useMemo: function (e, t) {
            var n = ct();
            return t = t === void 0 ? null : t,
                e = e(),
                n.memoizedState = [e, t],
                e
        },
        useReducer: function (e, t, n) {
            var r = ct();
            return t = n !== void 0 ? n(t) : t,
                r.memoizedState = r.baseState = t,
                e = {
                    pending: null,
                    interleaved: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: e,
                    lastRenderedState: t
                },
                r.queue = e,
                e = e.dispatch = bp.bind(null, fe, e),
                [r.memoizedState, e]
        },
        useRef: function (e) {
            var t = ct();
            return e = {
                current: e
            },
                t.memoizedState = e
        },
        useState: Ia,
        useDebugValue: zl,
        useDeferredValue: function (e) {
            return ct().memoizedState = e
        },
        useTransition: function () {
            var e = Ia(!1)
                , t = e[0];
            return e = Sp.bind(null, e[1]),
                ct().memoizedState = e,
                [t, e]
        },
        useMutableSource: function () { },
        useSyncExternalStore: function (e, t, n) {
            var r = fe
                , o = ct();
            if (ce) {
                if (n === void 0)
                    throw Error($(407));
                n = n()
            } else {
                if (n = t(),
                    we === null)
                    throw Error($(349));
                cn & 30 || _u(r, t, n)
            }
            o.memoizedState = n;
            var s = {
                value: n,
                getSnapshot: t
            };
            return o.queue = s,
                Ta(Tu.bind(null, r, s, e), [e]),
                r.flags |= 2048,
                Wr(9, Iu.bind(null, r, s, n, t), void 0, null),
                n
        },
        useId: function () {
            var e = ct()
                , t = we.identifierPrefix;
            if (ce) {
                var n = vt
                    , r = xt;
                n = (r & ~(1 << 32 - ot(r) - 1)).toString(32) + n,
                    t = ":" + t + "R" + n,
                    n = Rr++,
                    0 < n && (t += "H" + n.toString(32)),
                    t += ":"
            } else
                n = jp++,
                    t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    }
    , Cp = {
        readContext: Ze,
        useCallback: Nu,
        useContext: Ze,
        useEffect: wl,
        useImperativeHandle: Ru,
        useInsertionEffect: $u,
        useLayoutEffect: Fu,
        useMemo: Wu,
        useReducer: Wo,
        useRef: Lu,
        useState: function () {
            return Wo(Nr)
        },
        useDebugValue: zl,
        useDeferredValue: function (e) {
            var t = Je();
            return Bu(t, ke.memoizedState, e)
        },
        useTransition: function () {
            var e = Wo(Nr)[0]
                , t = Je().memoizedState;
            return [e, t]
        },
        useMutableSource: zu,
        useSyncExternalStore: Cu,
        useId: Du,
        unstable_isNewReconciler: !1
    }
    , _p = {
        readContext: Ze,
        useCallback: Nu,
        useContext: Ze,
        useEffect: wl,
        useImperativeHandle: Ru,
        useInsertionEffect: $u,
        useLayoutEffect: Fu,
        useMemo: Wu,
        useReducer: Bo,
        useRef: Lu,
        useState: function () {
            return Bo(Nr)
        },
        useDebugValue: zl,
        useDeferredValue: function (e) {
            var t = Je();
            return ke === null ? t.memoizedState = e : Bu(t, ke.memoizedState, e)
        },
        useTransition: function () {
            var e = Bo(Nr)[0]
                , t = Je().memoizedState;
            return [e, t]
        },
        useMutableSource: zu,
        useSyncExternalStore: Cu,
        useId: Du,
        unstable_isNewReconciler: !1
    };
function tt(e, t) {
    if (e && e.defaultProps) {
        t = pe({}, t),
            e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function ws(e, t, n, r) {
    t = e.memoizedState,
        n = n(r, t),
        n = n == null ? t : pe({}, t, n),
        e.memoizedState = n,
        e.lanes === 0 && (e.updateQueue.baseState = n)
}
var ao = {
    isMounted: function (e) {
        return (e = e._reactInternals) ? hn(e) === e : !1
    },
    enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = $e()
            , o = Dt(e)
            , s = kt(r, o);
        s.payload = t,
            n != null && (s.callback = n),
            t = Wt(e, s, o),
            t !== null && (st(t, e, o, r),
                Si(t, e, o))
    },
    enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = $e()
            , o = Dt(e)
            , s = kt(r, o);
        s.tag = 1,
            s.payload = t,
            n != null && (s.callback = n),
            t = Wt(e, s, o),
            t !== null && (st(t, e, o, r),
                Si(t, e, o))
    },
    enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = $e()
            , r = Dt(e)
            , o = kt(n, r);
        o.tag = 2,
            t != null && (o.callback = t),
            t = Wt(e, o, r),
            t !== null && (st(t, e, r, n),
                Si(t, e, r))
    }
};
function Ea(e, t, n, r, o, s, l) {
    return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, l) : t.prototype && t.prototype.isPureReactComponent ? !Er(n, r) || !Er(o, s) : !0
}
function Uu(e, t, n) {
    var r = !1
        , o = Ut
        , s = t.contextType;
    return typeof s == "object" && s !== null ? s = Ze(s) : (o = Be(t) ? ln : Me.current,
        r = t.contextTypes,
        s = (r = r != null) ? Un(e, o) : Ut),
        t = new t(n, s),
        e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
        t.updater = ao,
        e.stateNode = t,
        t._reactInternals = e,
        r && (e = e.stateNode,
            e.__reactInternalMemoizedUnmaskedChildContext = o,
            e.__reactInternalMemoizedMaskedChildContext = s),
        t
}
function Ma(e, t, n, r) {
    e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && ao.enqueueReplaceState(t, t.state, null)
}
function zs(e, t, n, r) {
    var o = e.stateNode;
    o.props = n,
        o.state = e.memoizedState,
        o.refs = {},
        yl(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? o.context = Ze(s) : (s = Be(t) ? ln : Me.current,
        o.context = Un(e, s)),
        o.state = e.memoizedState,
        s = t.getDerivedStateFromProps,
        typeof s == "function" && (ws(e, t, s, n),
            o.state = e.memoizedState),
        typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state,
            typeof o.componentWillMount == "function" && o.componentWillMount(),
            typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
            t !== o.state && ao.enqueueReplaceState(o, o.state, null),
            Ui(e, n, o, r),
            o.state = e.memoizedState),
        typeof o.componentDidMount == "function" && (e.flags |= 4194308)
}
function Xn(e, t) {
    try {
        var n = ""
            , r = t;
        do
            n += ef(r),
                r = r.return;
        while (r);
        var o = n
    } catch (s) {
        o = `
Error generating stack: ` + s.message + `
` + s.stack
    }
    return {
        value: e,
        source: t,
        stack: o,
        digest: null
    }
}
function Do(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Cs(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function () {
            throw n
        })
    }
}
var Ip = typeof WeakMap == "function" ? WeakMap : Map;
function Yu(e, t, n) {
    n = kt(-1, n),
        n.tag = 3,
        n.payload = {
            element: null
        };
    var r = t.value;
    return n.callback = function () {
        Vi || (Vi = !0,
            Rs = r),
            Cs(e, t)
    }
        ,
        n
}
function qu(e, t, n) {
    n = kt(-1, n),
        n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var o = t.value;
        n.payload = function () {
            return r(o)
        }
            ,
            n.callback = function () {
                Cs(e, t)
            }
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function () {
        Cs(e, t),
            typeof r != "function" && (Bt === null ? Bt = new Set([this]) : Bt.add(this));
        var l = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: l !== null ? l : ""
        })
    }
    ),
        n
}
function La(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new Ip;
        var o = new Set;
        r.set(t, o)
    } else
        o = r.get(t),
            o === void 0 && (o = new Set,
                r.set(t, o));
    o.has(n) || (o.add(n),
        e = Op.bind(null, e, t, n),
        t.then(e, e))
}
function $a(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
            t = t !== null ? t.dehydrated !== null : !0),
            t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function Fa(e, t, n, r, o) {
    return e.mode & 1 ? (e.flags |= 65536,
        e.lanes = o,
        e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
            n.flags |= 131072,
            n.flags &= -52805,
            n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = kt(-1, 1),
                t.tag = 2,
                Wt(n, t, 1))),
            n.lanes |= 1),
            e)
}
var Tp = zt.ReactCurrentOwner
    , Ne = !1;
function Le(e, t, n, r) {
    t.child = e === null ? ju(t, null, n, r) : qn(t, e.child, n, r)
}
function Pa(e, t, n, r, o) {
    n = n.render;
    var s = t.ref;
    return Wn(t, o),
        r = Sl(e, t, n, r, s, o),
        n = bl(),
        e !== null && !Ne ? (t.updateQueue = e.updateQueue,
            t.flags &= -2053,
            e.lanes &= ~o,
            wt(e, t, o)) : (ce && n && ul(t),
                t.flags |= 1,
                Le(e, t, r, o),
                t.child)
}
function Ra(e, t, n, r, o) {
    if (e === null) {
        var s = n.type;
        return typeof s == "function" && !$l(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
            t.type = s,
            Ku(e, t, s, r, o)) : (e = Ii(n.type, null, r, t, t.mode, o),
                e.ref = t.ref,
                e.return = t,
                t.child = e)
    }
    if (s = e.child,
        !(e.lanes & o)) {
        var l = s.memoizedProps;
        if (n = n.compare,
            n = n !== null ? n : Er,
            n(l, r) && e.ref === t.ref)
            return wt(e, t, o)
    }
    return t.flags |= 1,
        e = At(s, r),
        e.ref = t.ref,
        e.return = t,
        t.child = e
}
function Ku(e, t, n, r, o) {
    if (e !== null) {
        var s = e.memoizedProps;
        if (Er(s, r) && e.ref === t.ref)
            if (Ne = !1,
                t.pendingProps = r = s,
                (e.lanes & o) !== 0)
                e.flags & 131072 && (Ne = !0);
            else
                return t.lanes = e.lanes,
                    wt(e, t, o)
    }
    return _s(e, t, n, r, o)
}
function Xu(e, t, n) {
    var r = t.pendingProps
        , o = r.children
        , s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
                se($n, Ae),
                Ae |= n;
        else {
            if (!(n & 1073741824))
                return e = s !== null ? s.baseLanes | n : n,
                    t.lanes = t.childLanes = 1073741824,
                    t.memoizedState = {
                        baseLanes: e,
                        cachePool: null,
                        transitions: null
                    },
                    t.updateQueue = null,
                    se($n, Ae),
                    Ae |= e,
                    null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
                r = s !== null ? s.baseLanes : n,
                se($n, Ae),
                Ae |= r
        }
    else
        s !== null ? (r = s.baseLanes | n,
            t.memoizedState = null) : r = n,
            se($n, Ae),
            Ae |= r;
    return Le(e, t, o, n),
        t.child
}
function Vu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
        t.flags |= 2097152)
}
function _s(e, t, n, r, o) {
    var s = Be(n) ? ln : Me.current;
    return s = Un(t, s),
        Wn(t, o),
        n = Sl(e, t, n, r, s, o),
        r = bl(),
        e !== null && !Ne ? (t.updateQueue = e.updateQueue,
            t.flags &= -2053,
            e.lanes &= ~o,
            wt(e, t, o)) : (ce && r && ul(t),
                t.flags |= 1,
                Le(e, t, n, o),
                t.child)
}
function Na(e, t, n, r, o) {
    if (Be(n)) {
        var s = !0;
        Bi(t)
    } else
        s = !1;
    if (Wn(t, o),
        t.stateNode === null)
        zi(e, t),
            Uu(t, n, r),
            zs(t, n, r, o),
            r = !0;
    else if (e === null) {
        var l = t.stateNode
            , a = t.memoizedProps;
        l.props = a;
        var c = l.context
            , u = n.contextType;
        typeof u == "object" && u !== null ? u = Ze(u) : (u = Be(n) ? ln : Me.current,
            u = Un(t, u));
        var h = n.getDerivedStateFromProps
            , g = typeof h == "function" || typeof l.getSnapshotBeforeUpdate == "function";
        g || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (a !== r || c !== u) && Ma(t, l, r, u),
            It = !1;
        var f = t.memoizedState;
        l.state = f,
            Ui(t, r, l, o),
            c = t.memoizedState,
            a !== r || f !== c || We.current || It ? (typeof h == "function" && (ws(t, n, h, r),
                c = t.memoizedState),
                (a = It || Ea(t, n, a, r, f, c, u)) ? (g || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(),
                    typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()),
                    typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308),
                        t.memoizedProps = r,
                        t.memoizedState = c),
                l.props = r,
                l.state = c,
                l.context = u,
                r = a) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308),
                    r = !1)
    } else {
        l = t.stateNode,
            bu(e, t),
            a = t.memoizedProps,
            u = t.type === t.elementType ? a : tt(t.type, a),
            l.props = u,
            g = t.pendingProps,
            f = l.context,
            c = n.contextType,
            typeof c == "object" && c !== null ? c = Ze(c) : (c = Be(n) ? ln : Me.current,
                c = Un(t, c));
        var x = n.getDerivedStateFromProps;
        (h = typeof x == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (a !== g || f !== c) && Ma(t, l, r, c),
            It = !1,
            f = t.memoizedState,
            l.state = f,
            Ui(t, r, l, o);
        var y = t.memoizedState;
        a !== g || f !== y || We.current || It ? (typeof x == "function" && (ws(t, n, x, r),
            y = t.memoizedState),
            (u = It || Ea(t, n, u, r, f, y, c) || !1) ? (h || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(r, y, c),
                typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(r, y, c)),
                typeof l.componentDidUpdate == "function" && (t.flags |= 4),
                typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
                    typeof l.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
                    t.memoizedProps = r,
                    t.memoizedState = y),
            l.props = r,
            l.state = y,
            l.context = c,
            r = u) : (typeof l.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
                typeof l.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
                r = !1)
    }
    return Is(e, t, n, r, s, o)
}
function Is(e, t, n, r, o, s) {
    Vu(e, t);
    var l = (t.flags & 128) !== 0;
    if (!r && !l)
        return o && Sa(t, n, !1),
            wt(e, t, s);
    r = t.stateNode,
        Tp.current = t;
    var a = l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
        e !== null && l ? (t.child = qn(t, e.child, null, s),
            t.child = qn(t, null, a, s)) : Le(e, t, a, s),
        t.memoizedState = r.state,
        o && Sa(t, n, !0),
        t.child
}
function Qu(e) {
    var t = e.stateNode;
    t.pendingContext ? ja(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ja(e, t.context, !1),
        xl(e, t.containerInfo)
}
function Wa(e, t, n, r, o) {
    return Yn(),
        fl(o),
        t.flags |= 256,
        Le(e, t, n, r),
        t.child
}
var Ts = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Es(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function Gu(e, t, n) {
    var r = t.pendingProps, o = de.current, s = !1, l = (t.flags & 128) !== 0, a;
    if ((a = l) || (a = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
        a ? (s = !0,
            t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1),
        se(de, o & 1),
        e === null)
        return Ss(t),
            e = t.memoizedState,
            e !== null && (e = e.dehydrated,
                e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
                    null) : (l = r.children,
                        e = r.fallback,
                        s ? (r = t.mode,
                            s = t.child,
                            l = {
                                mode: "hidden",
                                children: l
                            },
                            !(r & 1) && s !== null ? (s.childLanes = 0,
                                s.pendingProps = l) : s = fo(l, r, 0, null),
                            e = sn(e, r, n, null),
                            s.return = t,
                            e.return = t,
                            s.sibling = e,
                            t.child = s,
                            t.child.memoizedState = Es(n),
                            t.memoizedState = Ts,
                            e) : Cl(t, l));
    if (o = e.memoizedState,
        o !== null && (a = o.dehydrated,
            a !== null))
        return Ep(e, t, l, r, a, o, n);
    if (s) {
        s = r.fallback,
            l = t.mode,
            o = e.child,
            a = o.sibling;
        var c = {
            mode: "hidden",
            children: r.children
        };
        return !(l & 1) && t.child !== o ? (r = t.child,
            r.childLanes = 0,
            r.pendingProps = c,
            t.deletions = null) : (r = At(o, c),
                r.subtreeFlags = o.subtreeFlags & 14680064),
            a !== null ? s = At(a, s) : (s = sn(s, l, n, null),
                s.flags |= 2),
            s.return = t,
            r.return = t,
            r.sibling = s,
            t.child = r,
            r = s,
            s = t.child,
            l = e.child.memoizedState,
            l = l === null ? Es(n) : {
                baseLanes: l.baseLanes | n,
                cachePool: null,
                transitions: l.transitions
            },
            s.memoizedState = l,
            s.childLanes = e.childLanes & ~n,
            t.memoizedState = Ts,
            r
    }
    return s = e.child,
        e = s.sibling,
        r = At(s, {
            mode: "visible",
            children: r.children
        }),
        !(t.mode & 1) && (r.lanes = n),
        r.return = t,
        r.sibling = null,
        e !== null && (n = t.deletions,
            n === null ? (t.deletions = [e],
                t.flags |= 16) : n.push(e)),
        t.child = r,
        t.memoizedState = null,
        r
}
function Cl(e, t) {
    return t = fo({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
        t.return = e,
        e.child = t
}
function ai(e, t, n, r) {
    return r !== null && fl(r),
        qn(t, e.child, null, n),
        e = Cl(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
}
function Ep(e, t, n, r, o, s, l) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
            r = Do(Error($(422))),
            ai(e, t, l, r)) : t.memoizedState !== null ? (t.child = e.child,
                t.flags |= 128,
                null) : (s = r.fallback,
                    o = t.mode,
                    r = fo({
                        mode: "visible",
                        children: r.children
                    }, o, 0, null),
                    s = sn(s, o, l, null),
                    s.flags |= 2,
                    r.return = t,
                    s.return = t,
                    r.sibling = s,
                    t.child = r,
                    t.mode & 1 && qn(t, e.child, null, l),
                    t.child.memoizedState = Es(l),
                    t.memoizedState = Ts,
                    s);
    if (!(t.mode & 1))
        return ai(e, t, l, null);
    if (o.data === "$!") {
        if (r = o.nextSibling && o.nextSibling.dataset,
            r)
            var a = r.dgst;
        return r = a,
            s = Error($(419)),
            r = Do(s, r, void 0),
            ai(e, t, l, r)
    }
    if (a = (l & e.childLanes) !== 0,
        Ne || a) {
        if (r = we,
            r !== null) {
            switch (l & -l) {
                case 4:
                    o = 2;
                    break;
                case 16:
                    o = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    o = 32;
                    break;
                case 536870912:
                    o = 268435456;
                    break;
                default:
                    o = 0
            }
            o = o & (r.suspendedLanes | l) ? 0 : o,
                o !== 0 && o !== s.retryLane && (s.retryLane = o,
                    bt(e, o),
                    st(r, e, o, -1))
        }
        return Ll(),
            r = Do(Error($(421))),
            ai(e, t, l, r)
    }
    return o.data === "$?" ? (t.flags |= 128,
        t.child = e.child,
        t = Hp.bind(null, e),
        o._reactRetry = t,
        null) : (e = s.treeContext,
            Oe = Nt(o.nextSibling),
            Ue = t,
            ce = !0,
            it = null,
            e !== null && (Xe[Ve++] = xt,
                Xe[Ve++] = vt,
                Xe[Ve++] = an,
                xt = e.id,
                vt = e.overflow,
                an = t),
            t = Cl(t, r.children),
            t.flags |= 4096,
            t)
}
function Ba(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
        bs(e.return, t, n)
}
function Ao(e, t, n, r, o) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o
    } : (s.isBackwards = t,
        s.rendering = null,
        s.renderingStartTime = 0,
        s.last = r,
        s.tail = n,
        s.tailMode = o)
}
function Zu(e, t, n) {
    var r = t.pendingProps
        , o = r.revealOrder
        , s = r.tail;
    if (Le(e, t, r.children, n),
        r = de.current,
        r & 2)
        r = r & 1 | 2,
            t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null;) {
                if (e.tag === 13)
                    e.memoizedState !== null && Ba(e, n, t);
                else if (e.tag === 19)
                    Ba(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                        e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                    e = e.sibling
            }
        r &= 1
    }
    if (se(de, r),
        !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (o) {
            case "forwards":
                for (n = t.child,
                    o = null; n !== null;)
                    e = n.alternate,
                        e !== null && Yi(e) === null && (o = n),
                        n = n.sibling;
                n = o,
                    n === null ? (o = t.child,
                        t.child = null) : (o = n.sibling,
                            n.sibling = null),
                    Ao(t, !1, o, n, s);
                break;
            case "backwards":
                for (n = null,
                    o = t.child,
                    t.child = null; o !== null;) {
                    if (e = o.alternate,
                        e !== null && Yi(e) === null) {
                        t.child = o;
                        break
                    }
                    e = o.sibling,
                        o.sibling = n,
                        n = o,
                        o = e
                }
                Ao(t, !0, n, null, s);
                break;
            case "together":
                Ao(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
        }
    return t.child
}
function zi(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
        t.alternate = null,
        t.flags |= 2)
}
function wt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
        un |= t.lanes,
        !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error($(153));
    if (t.child !== null) {
        for (e = t.child,
            n = At(e, e.pendingProps),
            t.child = n,
            n.return = t; e.sibling !== null;)
            e = e.sibling,
                n = n.sibling = At(e, e.pendingProps),
                n.return = t;
        n.sibling = null
    }
    return t.child
}
function Mp(e, t, n) {
    switch (t.tag) {
        case 3:
            Qu(t),
                Yn();
            break;
        case 5:
            wu(t);
            break;
        case 1:
            Be(t.type) && Bi(t);
            break;
        case 4:
            xl(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context
                , o = t.memoizedProps.value;
            se(Oi, r._currentValue),
                r._currentValue = o;
            break;
        case 13:
            if (r = t.memoizedState,
                r !== null)
                return r.dehydrated !== null ? (se(de, de.current & 1),
                    t.flags |= 128,
                    null) : n & t.child.childLanes ? Gu(e, t, n) : (se(de, de.current & 1),
                        e = wt(e, t, n),
                        e !== null ? e.sibling : null);
            se(de, de.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0,
                e.flags & 128) {
                if (r)
                    return Zu(e, t, n);
                t.flags |= 128
            }
            if (o = t.memoizedState,
                o !== null && (o.rendering = null,
                    o.tail = null,
                    o.lastEffect = null),
                se(de, de.current),
                r)
                break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0,
                Xu(e, t, n)
    }
    return wt(e, t, n)
}
var Ju, Ms, ed, td;
Ju = function (e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
                n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
            n = n.sibling
    }
}
    ;
Ms = function () { }
    ;
ed = function (e, t, n, r) {
    var o = e.memoizedProps;
    if (o !== r) {
        e = t.stateNode,
            rn(pt.current);
        var s = null;
        switch (n) {
            case "input":
                o = Jo(e, o),
                    r = Jo(e, r),
                    s = [];
                break;
            case "select":
                o = pe({}, o, {
                    value: void 0
                }),
                    r = pe({}, r, {
                        value: void 0
                    }),
                    s = [];
                break;
            case "textarea":
                o = ns(e, o),
                    r = ns(e, r),
                    s = [];
                break;
            default:
                typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ni)
        }
        is(n, r);
        var l;
        n = null;
        for (u in o)
            if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
                if (u === "style") {
                    var a = o[u];
                    for (l in a)
                        a.hasOwnProperty(l) && (n || (n = {}),
                            n[l] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (br.hasOwnProperty(u) ? s || (s = []) : (s = s || []).push(u, null));
        for (u in r) {
            var c = r[u];
            if (a = o != null ? o[u] : void 0,
                r.hasOwnProperty(u) && c !== a && (c != null || a != null))
                if (u === "style")
                    if (a) {
                        for (l in a)
                            !a.hasOwnProperty(l) || c && c.hasOwnProperty(l) || (n || (n = {}),
                                n[l] = "");
                        for (l in c)
                            c.hasOwnProperty(l) && a[l] !== c[l] && (n || (n = {}),
                                n[l] = c[l])
                    } else
                        n || (s || (s = []),
                            s.push(u, n)),
                            n = c;
                else
                    u === "dangerouslySetInnerHTML" ? (c = c ? c.__html : void 0,
                        a = a ? a.__html : void 0,
                        c != null && a !== c && (s = s || []).push(u, c)) : u === "children" ? typeof c != "string" && typeof c != "number" || (s = s || []).push(u, "" + c) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (br.hasOwnProperty(u) ? (c != null && u === "onScroll" && le("scroll", e),
                            s || a === c || (s = [])) : (s = s || []).push(u, c))
        }
        n && (s = s || []).push("style", n);
        var u = s;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
    ;
td = function (e, t, n, r) {
    n !== r && (t.flags |= 4)
}
    ;
function sr(e, t) {
    if (!ce)
        switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var n = null; t !== null;)
                    t.alternate !== null && (n = t),
                        t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = e.tail;
                for (var r = null; n !== null;)
                    n.alternate !== null && (r = n),
                        n = n.sibling;
                r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function Te(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
        , n = 0
        , r = 0;
    if (t)
        for (var o = e.child; o !== null;)
            n |= o.lanes | o.childLanes,
                r |= o.subtreeFlags & 14680064,
                r |= o.flags & 14680064,
                o.return = e,
                o = o.sibling;
    else
        for (o = e.child; o !== null;)
            n |= o.lanes | o.childLanes,
                r |= o.subtreeFlags,
                r |= o.flags,
                o.return = e,
                o = o.sibling;
    return e.subtreeFlags |= r,
        e.childLanes = n,
        t
}
function Lp(e, t, n) {
    var r = t.pendingProps;
    switch (dl(t),
    t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return Te(t),
                null;
        case 1:
            return Be(t.type) && Wi(),
                Te(t),
                null;
        case 3:
            return r = t.stateNode,
                Kn(),
                ae(We),
                ae(Me),
                kl(),
                r.pendingContext && (r.context = r.pendingContext,
                    r.pendingContext = null),
                (e === null || e.child === null) && (si(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
                    it !== null && (Bs(it),
                        it = null))),
                Ms(e, t),
                Te(t),
                null;
        case 5:
            vl(t);
            var o = rn(Pr.current);
            if (n = t.type,
                e !== null && t.stateNode != null)
                ed(e, t, n, r, o),
                    e.ref !== t.ref && (t.flags |= 512,
                        t.flags |= 2097152);
            else {
                if (!r) {
                    if (t.stateNode === null)
                        throw Error($(166));
                    return Te(t),
                        null
                }
                if (e = rn(pt.current),
                    si(t)) {
                    r = t.stateNode,
                        n = t.type;
                    var s = t.memoizedProps;
                    switch (r[ut] = t,
                    r[$r] = s,
                    e = (t.mode & 1) !== 0,
                    n) {
                        case "dialog":
                            le("cancel", r),
                                le("close", r);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            le("load", r);
                            break;
                        case "video":
                        case "audio":
                            for (o = 0; o < dr.length; o++)
                                le(dr[o], r);
                            break;
                        case "source":
                            le("error", r);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            le("error", r),
                                le("load", r);
                            break;
                        case "details":
                            le("toggle", r);
                            break;
                        case "input":
                            Xl(r, s),
                                le("invalid", r);
                            break;
                        case "select":
                            r._wrapperState = {
                                wasMultiple: !!s.multiple
                            },
                                le("invalid", r);
                            break;
                        case "textarea":
                            Ql(r, s),
                                le("invalid", r)
                    }
                    is(n, s),
                        o = null;
                    for (var l in s)
                        if (s.hasOwnProperty(l)) {
                            var a = s[l];
                            l === "children" ? typeof a == "string" ? r.textContent !== a && (s.suppressHydrationWarning !== !0 && oi(r.textContent, a, e),
                                o = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (s.suppressHydrationWarning !== !0 && oi(r.textContent, a, e),
                                    o = ["children", "" + a]) : br.hasOwnProperty(l) && a != null && l === "onScroll" && le("scroll", r)
                        }
                    switch (n) {
                        case "input":
                            Gr(r),
                                Vl(r, s, !0);
                            break;
                        case "textarea":
                            Gr(r),
                                Gl(r);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof s.onClick == "function" && (r.onclick = Ni)
                    }
                    r = o,
                        t.updateQueue = r,
                        r !== null && (t.flags |= 4)
                } else {
                    l = o.nodeType === 9 ? o : o.ownerDocument,
                        e === "http://www.w3.org/1999/xhtml" && (e = Tc(n)),
                        e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = l.createElement("div"),
                            e.innerHTML = "<script><\/script>",
                            e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = l.createElement(n, {
                                is: r.is
                            }) : (e = l.createElement(n),
                                n === "select" && (l = e,
                                    r.multiple ? l.multiple = !0 : r.size && (l.size = r.size))) : e = l.createElementNS(e, n),
                        e[ut] = t,
                        e[$r] = r,
                        Ju(e, t, !1, !1),
                        t.stateNode = e;
                    e: {
                        switch (l = os(n, r),
                        n) {
                            case "dialog":
                                le("cancel", e),
                                    le("close", e),
                                    o = r;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                le("load", e),
                                    o = r;
                                break;
                            case "video":
                            case "audio":
                                for (o = 0; o < dr.length; o++)
                                    le(dr[o], e);
                                o = r;
                                break;
                            case "source":
                                le("error", e),
                                    o = r;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                le("error", e),
                                    le("load", e),
                                    o = r;
                                break;
                            case "details":
                                le("toggle", e),
                                    o = r;
                                break;
                            case "input":
                                Xl(e, r),
                                    o = Jo(e, r),
                                    le("invalid", e);
                                break;
                            case "option":
                                o = r;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!r.multiple
                                },
                                    o = pe({}, r, {
                                        value: void 0
                                    }),
                                    le("invalid", e);
                                break;
                            case "textarea":
                                Ql(e, r),
                                    o = ns(e, r),
                                    le("invalid", e);
                                break;
                            default:
                                o = r
                        }
                        is(n, o),
                            a = o;
                        for (s in a)
                            if (a.hasOwnProperty(s)) {
                                var c = a[s];
                                s === "style" ? Lc(e, c) : s === "dangerouslySetInnerHTML" ? (c = c ? c.__html : void 0,
                                    c != null && Ec(e, c)) : s === "children" ? typeof c == "string" ? (n !== "textarea" || c !== "") && wr(e, c) : typeof c == "number" && wr(e, "" + c) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (br.hasOwnProperty(s) ? c != null && s === "onScroll" && le("scroll", e) : c != null && Qs(e, s, c, l))
                            }
                        switch (n) {
                            case "input":
                                Gr(e),
                                    Vl(e, r, !1);
                                break;
                            case "textarea":
                                Gr(e),
                                    Gl(e);
                                break;
                            case "option":
                                r.value != null && e.setAttribute("value", "" + Ht(r.value));
                                break;
                            case "select":
                                e.multiple = !!r.multiple,
                                    s = r.value,
                                    s != null ? Fn(e, !!r.multiple, s, !1) : r.defaultValue != null && Fn(e, !!r.multiple, r.defaultValue, !0);
                                break;
                            default:
                                typeof o.onClick == "function" && (e.onclick = Ni)
                        }
                        switch (n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                r = !!r.autoFocus;
                                break e;
                            case "img":
                                r = !0;
                                break e;
                            default:
                                r = !1
                        }
                    }
                    r && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512,
                    t.flags |= 2097152)
            }
            return Te(t),
                null;
        case 6:
            if (e && t.stateNode != null)
                td(e, t, e.memoizedProps, r);
            else {
                if (typeof r != "string" && t.stateNode === null)
                    throw Error($(166));
                if (n = rn(Pr.current),
                    rn(pt.current),
                    si(t)) {
                    if (r = t.stateNode,
                        n = t.memoizedProps,
                        r[ut] = t,
                        (s = r.nodeValue !== n) && (e = Ue,
                            e !== null))
                        switch (e.tag) {
                            case 3:
                                oi(r.nodeValue, n, (e.mode & 1) !== 0);
                                break;
                            case 5:
                                e.memoizedProps.suppressHydrationWarning !== !0 && oi(r.nodeValue, n, (e.mode & 1) !== 0)
                        }
                    s && (t.flags |= 4)
                } else
                    r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                        r[ut] = t,
                        t.stateNode = r
            }
            return Te(t),
                null;
        case 13:
            if (ae(de),
                r = t.memoizedState,
                e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (ce && Oe !== null && t.mode & 1 && !(t.flags & 128))
                    vu(),
                        Yn(),
                        t.flags |= 98560,
                        s = !1;
                else if (s = si(t),
                    r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!s)
                            throw Error($(318));
                        if (s = t.memoizedState,
                            s = s !== null ? s.dehydrated : null,
                            !s)
                            throw Error($(317));
                        s[ut] = t
                    } else
                        Yn(),
                            !(t.flags & 128) && (t.memoizedState = null),
                            t.flags |= 4;
                    Te(t),
                        s = !1
                } else
                    it !== null && (Bs(it),
                        it = null),
                        s = !0;
                if (!s)
                    return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n,
                t) : (r = r !== null,
                    r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
                        t.mode & 1 && (e === null || de.current & 1 ? je === 0 && (je = 3) : Ll())),
                    t.updateQueue !== null && (t.flags |= 4),
                    Te(t),
                    null);
        case 4:
            return Kn(),
                Ms(e, t),
                e === null && Mr(t.stateNode.containerInfo),
                Te(t),
                null;
        case 10:
            return ml(t.type._context),
                Te(t),
                null;
        case 17:
            return Be(t.type) && Wi(),
                Te(t),
                null;
        case 19:
            if (ae(de),
                s = t.memoizedState,
                s === null)
                return Te(t),
                    null;
            if (r = (t.flags & 128) !== 0,
                l = s.rendering,
                l === null)
                if (r)
                    sr(s, !1);
                else {
                    if (je !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (l = Yi(e),
                                l !== null) {
                                for (t.flags |= 128,
                                    sr(s, !1),
                                    r = l.updateQueue,
                                    r !== null && (t.updateQueue = r,
                                        t.flags |= 4),
                                    t.subtreeFlags = 0,
                                    r = n,
                                    n = t.child; n !== null;)
                                    s = n,
                                        e = r,
                                        s.flags &= 14680066,
                                        l = s.alternate,
                                        l === null ? (s.childLanes = 0,
                                            s.lanes = e,
                                            s.child = null,
                                            s.subtreeFlags = 0,
                                            s.memoizedProps = null,
                                            s.memoizedState = null,
                                            s.updateQueue = null,
                                            s.dependencies = null,
                                            s.stateNode = null) : (s.childLanes = l.childLanes,
                                                s.lanes = l.lanes,
                                                s.child = l.child,
                                                s.subtreeFlags = 0,
                                                s.deletions = null,
                                                s.memoizedProps = l.memoizedProps,
                                                s.memoizedState = l.memoizedState,
                                                s.updateQueue = l.updateQueue,
                                                s.type = l.type,
                                                e = l.dependencies,
                                                s.dependencies = e === null ? null : {
                                                    lanes: e.lanes,
                                                    firstContext: e.firstContext
                                                }),
                                        n = n.sibling;
                                return se(de, de.current & 1 | 2),
                                    t.child
                            }
                            e = e.sibling
                        }
                    s.tail !== null && ge() > Vn && (t.flags |= 128,
                        r = !0,
                        sr(s, !1),
                        t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = Yi(l),
                        e !== null) {
                        if (t.flags |= 128,
                            r = !0,
                            n = e.updateQueue,
                            n !== null && (t.updateQueue = n,
                                t.flags |= 4),
                            sr(s, !0),
                            s.tail === null && s.tailMode === "hidden" && !l.alternate && !ce)
                            return Te(t),
                                null
                    } else
                        2 * ge() - s.renderingStartTime > Vn && n !== 1073741824 && (t.flags |= 128,
                            r = !0,
                            sr(s, !1),
                            t.lanes = 4194304);
                s.isBackwards ? (l.sibling = t.child,
                    t.child = l) : (n = s.last,
                        n !== null ? n.sibling = l : t.child = l,
                        s.last = l)
            }
            return s.tail !== null ? (t = s.tail,
                s.rendering = t,
                s.tail = t.sibling,
                s.renderingStartTime = ge(),
                t.sibling = null,
                n = de.current,
                se(de, r ? n & 1 | 2 : n & 1),
                t) : (Te(t),
                    null);
        case 22:
        case 23:
            return Ml(),
                r = t.memoizedState !== null,
                e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
                r && t.mode & 1 ? Ae & 1073741824 && (Te(t),
                    t.subtreeFlags & 6 && (t.flags |= 8192)) : Te(t),
                null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error($(156, t.tag))
}
function $p(e, t) {
    switch (dl(t),
    t.tag) {
        case 1:
            return Be(t.type) && Wi(),
                e = t.flags,
                e & 65536 ? (t.flags = e & -65537 | 128,
                    t) : null;
        case 3:
            return Kn(),
                ae(We),
                ae(Me),
                kl(),
                e = t.flags,
                e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
                    t) : null;
        case 5:
            return vl(t),
                null;
        case 13:
            if (ae(de),
                e = t.memoizedState,
                e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error($(340));
                Yn()
            }
            return e = t.flags,
                e & 65536 ? (t.flags = e & -65537 | 128,
                    t) : null;
        case 19:
            return ae(de),
                null;
        case 4:
            return Kn(),
                null;
        case 10:
            return ml(t.type._context),
                null;
        case 22:
        case 23:
            return Ml(),
                null;
        case 24:
            return null;
        default:
            return null
    }
}
var ci = !1
    , Ee = !1
    , Fp = typeof WeakSet == "function" ? WeakSet : Set
    , N = null;
function Ln(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                me(e, t, r)
            }
        else
            n.current = null
}
function Ls(e, t, n) {
    try {
        n()
    } catch (r) {
        me(e, t, r)
    }
}
var Da = !1;
function Pp(e, t) {
    if (ms = Fi,
        e = su(),
        cl(e)) {
        if ("selectionStart" in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var o = r.anchorOffset
                        , s = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                            s.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var l = 0
                        , a = -1
                        , c = -1
                        , u = 0
                        , h = 0
                        , g = e
                        , f = null;
                    t: for (; ;) {
                        for (var x; g !== n || o !== 0 && g.nodeType !== 3 || (a = l + o),
                            g !== s || r !== 0 && g.nodeType !== 3 || (c = l + r),
                            g.nodeType === 3 && (l += g.nodeValue.length),
                            (x = g.firstChild) !== null;)
                            f = g,
                                g = x;
                        for (; ;) {
                            if (g === e)
                                break t;
                            if (f === n && ++u === o && (a = l),
                                f === s && ++h === r && (c = l),
                                (x = g.nextSibling) !== null)
                                break;
                            g = f,
                                f = g.parentNode
                        }
                        g = x
                    }
                    n = a === -1 || c === -1 ? null : {
                        start: a,
                        end: c
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (gs = {
        focusedElem: e,
        selectionRange: n
    },
        Fi = !1,
        N = t; N !== null;)
        if (t = N,
            e = t.child,
            (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
                N = e;
        else
            for (; N !== null;) {
                t = N;
                try {
                    var y = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                            case 0:
                            case 11:
                            case 15:
                                break;
                            case 1:
                                if (y !== null) {
                                    var S = y.memoizedProps
                                        , b = y.memoizedState
                                        , p = t.stateNode
                                        , d = p.getSnapshotBeforeUpdate(t.elementType === t.type ? S : tt(t.type, S), b);
                                    p.__reactInternalSnapshotBeforeUpdate = d
                                }
                                break;
                            case 3:
                                var m = t.stateNode.containerInfo;
                                m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
                                break;
                            case 5:
                            case 6:
                            case 4:
                            case 17:
                                break;
                            default:
                                throw Error($(163))
                        }
                } catch (v) {
                    me(t, t.return, v)
                }
                if (e = t.sibling,
                    e !== null) {
                    e.return = t.return,
                        N = e;
                    break
                }
                N = t.return
            }
    return y = Da,
        Da = !1,
        y
}
function xr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
        r !== null) {
        var o = r = r.next;
        do {
            if ((o.tag & e) === e) {
                var s = o.destroy;
                o.destroy = void 0,
                    s !== void 0 && Ls(t, n, s)
            }
            o = o.next
        } while (o !== r)
    }
}
function co(e, t) {
    if (t = t.updateQueue,
        t = t !== null ? t.lastEffect : null,
        t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function $s(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function nd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
        nd(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
            t !== null && (delete t[ut],
                delete t[$r],
                delete t[vs],
                delete t[yp],
                delete t[xp])),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
}
function rd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Aa(e) {
    e: for (; ;) {
        for (; e.sibling === null;) {
            if (e.return === null || rd(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
                e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Fs(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
            t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
                t.insertBefore(e, n)) : (t = n,
                    t.appendChild(e)),
                n = n._reactRootContainer,
                n != null || t.onclick !== null || (t.onclick = Ni));
    else if (r !== 4 && (e = e.child,
        e !== null))
        for (Fs(e, t, n),
            e = e.sibling; e !== null;)
            Fs(e, t, n),
                e = e.sibling
}
function Ps(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
            t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
        e !== null))
        for (Ps(e, t, n),
            e = e.sibling; e !== null;)
            Ps(e, t, n),
                e = e.sibling
}
var ze = null
    , rt = !1;
function Ct(e, t, n) {
    for (n = n.child; n !== null;)
        id(e, t, n),
            n = n.sibling
}
function id(e, t, n) {
    if (ft && typeof ft.onCommitFiberUnmount == "function")
        try {
            ft.onCommitFiberUnmount(to, n)
        } catch { }
    switch (n.tag) {
        case 5:
            Ee || Ln(n, t);
        case 6:
            var r = ze
                , o = rt;
            ze = null,
                Ct(e, t, n),
                ze = r,
                rt = o,
                ze !== null && (rt ? (e = ze,
                    n = n.stateNode,
                    e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ze.removeChild(n.stateNode));
            break;
        case 18:
            ze !== null && (rt ? (e = ze,
                n = n.stateNode,
                e.nodeType === 8 ? Fo(e.parentNode, n) : e.nodeType === 1 && Fo(e, n),
                Ir(e)) : Fo(ze, n.stateNode));
            break;
        case 4:
            r = ze,
                o = rt,
                ze = n.stateNode.containerInfo,
                rt = !0,
                Ct(e, t, n),
                ze = r,
                rt = o;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!Ee && (r = n.updateQueue,
                r !== null && (r = r.lastEffect,
                    r !== null))) {
                o = r = r.next;
                do {
                    var s = o
                        , l = s.destroy;
                    s = s.tag,
                        l !== void 0 && (s & 2 || s & 4) && Ls(n, t, l),
                        o = o.next
                } while (o !== r)
            }
            Ct(e, t, n);
            break;
        case 1:
            if (!Ee && (Ln(n, t),
                r = n.stateNode,
                typeof r.componentWillUnmount == "function"))
                try {
                    r.props = n.memoizedProps,
                        r.state = n.memoizedState,
                        r.componentWillUnmount()
                } catch (a) {
                    me(n, t, a)
                }
            Ct(e, t, n);
            break;
        case 21:
            Ct(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (Ee = (r = Ee) || n.memoizedState !== null,
                Ct(e, t, n),
                Ee = r) : Ct(e, t, n);
            break;
        default:
            Ct(e, t, n)
    }
}
function Oa(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new Fp),
            t.forEach(function (r) {
                var o = Up.bind(null, e, r);
                n.has(r) || (n.add(r),
                    r.then(o, o))
            })
    }
}
function et(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var o = n[r];
            try {
                var s = e
                    , l = t
                    , a = l;
                e: for (; a !== null;) {
                    switch (a.tag) {
                        case 5:
                            ze = a.stateNode,
                                rt = !1;
                            break e;
                        case 3:
                            ze = a.stateNode.containerInfo,
                                rt = !0;
                            break e;
                        case 4:
                            ze = a.stateNode.containerInfo,
                                rt = !0;
                            break e
                    }
                    a = a.return
                }
                if (ze === null)
                    throw Error($(160));
                id(s, l, o),
                    ze = null,
                    rt = !1;
                var c = o.alternate;
                c !== null && (c.return = null),
                    o.return = null
            } catch (u) {
                me(o, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;)
            od(t, e),
                t = t.sibling
}
function od(e, t) {
    var n = e.alternate
        , r = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (et(t, e),
                at(e),
                r & 4) {
                try {
                    xr(3, e, e.return),
                        co(3, e)
                } catch (S) {
                    me(e, e.return, S)
                }
                try {
                    xr(5, e, e.return)
                } catch (S) {
                    me(e, e.return, S)
                }
            }
            break;
        case 1:
            et(t, e),
                at(e),
                r & 512 && n !== null && Ln(n, n.return);
            break;
        case 5:
            if (et(t, e),
                at(e),
                r & 512 && n !== null && Ln(n, n.return),
                e.flags & 32) {
                var o = e.stateNode;
                try {
                    wr(o, "")
                } catch (S) {
                    me(e, e.return, S)
                }
            }
            if (r & 4 && (o = e.stateNode,
                o != null)) {
                var s = e.memoizedProps
                    , l = n !== null ? n.memoizedProps : s
                    , a = e.type
                    , c = e.updateQueue;
                if (e.updateQueue = null,
                    c !== null)
                    try {
                        a === "input" && s.type === "radio" && s.name != null && _c(o, s),
                            os(a, l);
                        var u = os(a, s);
                        for (l = 0; l < c.length; l += 2) {
                            var h = c[l]
                                , g = c[l + 1];
                            h === "style" ? Lc(o, g) : h === "dangerouslySetInnerHTML" ? Ec(o, g) : h === "children" ? wr(o, g) : Qs(o, h, g, u)
                        }
                        switch (a) {
                            case "input":
                                es(o, s);
                                break;
                            case "textarea":
                                Ic(o, s);
                                break;
                            case "select":
                                var f = o._wrapperState.wasMultiple;
                                o._wrapperState.wasMultiple = !!s.multiple;
                                var x = s.value;
                                x != null ? Fn(o, !!s.multiple, x, !1) : f !== !!s.multiple && (s.defaultValue != null ? Fn(o, !!s.multiple, s.defaultValue, !0) : Fn(o, !!s.multiple, s.multiple ? [] : "", !1))
                        }
                        o[$r] = s
                    } catch (S) {
                        me(e, e.return, S)
                    }
            }
            break;
        case 6:
            if (et(t, e),
                at(e),
                r & 4) {
                if (e.stateNode === null)
                    throw Error($(162));
                o = e.stateNode,
                    s = e.memoizedProps;
                try {
                    o.nodeValue = s
                } catch (S) {
                    me(e, e.return, S)
                }
            }
            break;
        case 3:
            if (et(t, e),
                at(e),
                r & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    Ir(t.containerInfo)
                } catch (S) {
                    me(e, e.return, S)
                }
            break;
        case 4:
            et(t, e),
                at(e);
            break;
        case 13:
            et(t, e),
                at(e),
                o = e.child,
                o.flags & 8192 && (s = o.memoizedState !== null,
                    o.stateNode.isHidden = s,
                    !s || o.alternate !== null && o.alternate.memoizedState !== null || (Tl = ge())),
                r & 4 && Oa(e);
            break;
        case 22:
            if (h = n !== null && n.memoizedState !== null,
                e.mode & 1 ? (Ee = (u = Ee) || h,
                    et(t, e),
                    Ee = u) : et(t, e),
                at(e),
                r & 8192) {
                if (u = e.memoizedState !== null,
                    (e.stateNode.isHidden = u) && !h && e.mode & 1)
                    for (N = e,
                        h = e.child; h !== null;) {
                        for (g = N = h; N !== null;) {
                            switch (f = N,
                            x = f.child,
                            f.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    xr(4, f, f.return);
                                    break;
                                case 1:
                                    Ln(f, f.return);
                                    var y = f.stateNode;
                                    if (typeof y.componentWillUnmount == "function") {
                                        r = f,
                                            n = f.return;
                                        try {
                                            t = r,
                                                y.props = t.memoizedProps,
                                                y.state = t.memoizedState,
                                                y.componentWillUnmount()
                                        } catch (S) {
                                            me(r, n, S)
                                        }
                                    }
                                    break;
                                case 5:
                                    Ln(f, f.return);
                                    break;
                                case 22:
                                    if (f.memoizedState !== null) {
                                        Ua(g);
                                        continue
                                    }
                            }
                            x !== null ? (x.return = f,
                                N = x) : Ua(g)
                        }
                        h = h.sibling
                    }
                e: for (h = null,
                    g = e; ;) {
                    if (g.tag === 5) {
                        if (h === null) {
                            h = g;
                            try {
                                o = g.stateNode,
                                    u ? (s = o.style,
                                        typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (a = g.stateNode,
                                            c = g.memoizedProps.style,
                                            l = c != null && c.hasOwnProperty("display") ? c.display : null,
                                            a.style.display = Mc("display", l))
                            } catch (S) {
                                me(e, e.return, S)
                            }
                        }
                    } else if (g.tag === 6) {
                        if (h === null)
                            try {
                                g.stateNode.nodeValue = u ? "" : g.memoizedProps
                            } catch (S) {
                                me(e, e.return, S)
                            }
                    } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
                        g.child.return = g,
                            g = g.child;
                        continue
                    }
                    if (g === e)
                        break e;
                    for (; g.sibling === null;) {
                        if (g.return === null || g.return === e)
                            break e;
                        h === g && (h = null),
                            g = g.return
                    }
                    h === g && (h = null),
                        g.sibling.return = g.return,
                        g = g.sibling
                }
            }
            break;
        case 19:
            et(t, e),
                at(e),
                r & 4 && Oa(e);
            break;
        case 21:
            break;
        default:
            et(t, e),
                at(e)
    }
}
function at(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (rd(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error($(160))
            }
            switch (r.tag) {
                case 5:
                    var o = r.stateNode;
                    r.flags & 32 && (wr(o, ""),
                        r.flags &= -33);
                    var s = Aa(e);
                    Ps(e, s, o);
                    break;
                case 3:
                case 4:
                    var l = r.stateNode.containerInfo
                        , a = Aa(e);
                    Fs(e, a, l);
                    break;
                default:
                    throw Error($(161))
            }
        } catch (c) {
            me(e, e.return, c)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function Rp(e, t, n) {
    N = e,
        sd(e)
}
function sd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; N !== null;) {
        var o = N
            , s = o.child;
        if (o.tag === 22 && r) {
            var l = o.memoizedState !== null || ci;
            if (!l) {
                var a = o.alternate
                    , c = a !== null && a.memoizedState !== null || Ee;
                a = ci;
                var u = Ee;
                if (ci = l,
                    (Ee = c) && !u)
                    for (N = o; N !== null;)
                        l = N,
                            c = l.child,
                            l.tag === 22 && l.memoizedState !== null ? Ya(o) : c !== null ? (c.return = l,
                                N = c) : Ya(o);
                for (; s !== null;)
                    N = s,
                        sd(s),
                        s = s.sibling;
                N = o,
                    ci = a,
                    Ee = u
            }
            Ha(e)
        } else
            o.subtreeFlags & 8772 && s !== null ? (s.return = o,
                N = s) : Ha(e)
    }
}
function Ha(e) {
    for (; N !== null;) {
        var t = N;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            Ee || co(5, t);
                            break;
                        case 1:
                            var r = t.stateNode;
                            if (t.flags & 4 && !Ee)
                                if (n === null)
                                    r.componentDidMount();
                                else {
                                    var o = t.elementType === t.type ? n.memoizedProps : tt(t.type, n.memoizedProps);
                                    r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                                }
                            var s = t.updateQueue;
                            s !== null && _a(t, s, r);
                            break;
                        case 3:
                            var l = t.updateQueue;
                            if (l !== null) {
                                if (n = null,
                                    t.child !== null)
                                    switch (t.child.tag) {
                                        case 5:
                                            n = t.child.stateNode;
                                            break;
                                        case 1:
                                            n = t.child.stateNode
                                    }
                                _a(t, l, n)
                            }
                            break;
                        case 5:
                            var a = t.stateNode;
                            if (n === null && t.flags & 4) {
                                n = a;
                                var c = t.memoizedProps;
                                switch (t.type) {
                                    case "button":
                                    case "input":
                                    case "select":
                                    case "textarea":
                                        c.autoFocus && n.focus();
                                        break;
                                    case "img":
                                        c.src && (n.src = c.src)
                                }
                            }
                            break;
                        case 6:
                            break;
                        case 4:
                            break;
                        case 12:
                            break;
                        case 13:
                            if (t.memoizedState === null) {
                                var u = t.alternate;
                                if (u !== null) {
                                    var h = u.memoizedState;
                                    if (h !== null) {
                                        var g = h.dehydrated;
                                        g !== null && Ir(g)
                                    }
                                }
                            }
                            break;
                        case 19:
                        case 17:
                        case 21:
                        case 22:
                        case 23:
                        case 25:
                            break;
                        default:
                            throw Error($(163))
                    }
                Ee || t.flags & 512 && $s(t)
            } catch (f) {
                me(t, t.return, f)
            }
        }
        if (t === e) {
            N = null;
            break
        }
        if (n = t.sibling,
            n !== null) {
            n.return = t.return,
                N = n;
            break
        }
        N = t.return
    }
}
function Ua(e) {
    for (; N !== null;) {
        var t = N;
        if (t === e) {
            N = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
                N = n;
            break
        }
        N = t.return
    }
}
function Ya(e) {
    for (; N !== null;) {
        var t = N;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        co(4, t)
                    } catch (c) {
                        me(t, n, c)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == "function") {
                        var o = t.return;
                        try {
                            r.componentDidMount()
                        } catch (c) {
                            me(t, o, c)
                        }
                    }
                    var s = t.return;
                    try {
                        $s(t)
                    } catch (c) {
                        me(t, s, c)
                    }
                    break;
                case 5:
                    var l = t.return;
                    try {
                        $s(t)
                    } catch (c) {
                        me(t, l, c)
                    }
            }
        } catch (c) {
            me(t, t.return, c)
        }
        if (t === e) {
            N = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
                N = a;
            break
        }
        N = t.return
    }
}
var Np = Math.ceil
    , Xi = zt.ReactCurrentDispatcher
    , _l = zt.ReactCurrentOwner
    , Ge = zt.ReactCurrentBatchConfig
    , ee = 0
    , we = null
    , xe = null
    , Ce = 0
    , Ae = 0
    , $n = Kt(0)
    , je = 0
    , Br = null
    , un = 0
    , uo = 0
    , Il = 0
    , vr = null
    , Re = null
    , Tl = 0
    , Vn = 1 / 0
    , mt = null
    , Vi = !1
    , Rs = null
    , Bt = null
    , ui = !1
    , Lt = null
    , Qi = 0
    , kr = 0
    , Ns = null
    , Ci = -1
    , _i = 0;
function $e() {
    return ee & 6 ? ge() : Ci !== -1 ? Ci : Ci = ge()
}
function Dt(e) {
    return e.mode & 1 ? ee & 2 && Ce !== 0 ? Ce & -Ce : kp.transition !== null ? (_i === 0 && (_i = Uc()),
        _i) : (e = re,
            e !== 0 || (e = window.event,
                e = e === void 0 ? 16 : Gc(e.type)),
            e) : 1
}
function st(e, t, n, r) {
    if (50 < kr)
        throw kr = 0,
        Ns = null,
        Error($(185));
    Ar(e, n, r),
        (!(ee & 2) || e !== we) && (e === we && (!(ee & 2) && (uo |= n),
            je === 4 && Et(e, Ce)),
            De(e, r),
            n === 1 && ee === 0 && !(t.mode & 1) && (Vn = ge() + 500,
                so && Xt()))
}
function De(e, t) {
    var n = e.callbackNode;
    kf(e, t);
    var r = $i(e, e === we ? Ce : 0);
    if (r === 0)
        n !== null && ea(n),
            e.callbackNode = null,
            e.callbackPriority = 0;
    else if (t = r & -r,
        e.callbackPriority !== t) {
        if (n != null && ea(n),
            t === 1)
            e.tag === 0 ? vp(qa.bind(null, e)) : gu(qa.bind(null, e)),
                mp(function () {
                    !(ee & 6) && Xt()
                }),
                n = null;
        else {
            switch (Yc(r)) {
                case 1:
                    n = tl;
                    break;
                case 4:
                    n = Oc;
                    break;
                case 16:
                    n = Li;
                    break;
                case 536870912:
                    n = Hc;
                    break;
                default:
                    n = Li
            }
            n = hd(n, ld.bind(null, e))
        }
        e.callbackPriority = t,
            e.callbackNode = n
    }
}
function ld(e, t) {
    if (Ci = -1,
        _i = 0,
        ee & 6)
        throw Error($(327));
    var n = e.callbackNode;
    if (Bn() && e.callbackNode !== n)
        return null;
    var r = $i(e, e === we ? Ce : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Gi(e, r);
    else {
        t = r;
        var o = ee;
        ee |= 2;
        var s = cd();
        (we !== e || Ce !== t) && (mt = null,
            Vn = ge() + 500,
            on(e, t));
        do
            try {
                Dp();
                break
            } catch (a) {
                ad(e, a)
            }
        while (!0);
        hl(),
            Xi.current = s,
            ee = o,
            xe !== null ? t = 0 : (we = null,
                Ce = 0,
                t = je)
    }
    if (t !== 0) {
        if (t === 2 && (o = us(e),
            o !== 0 && (r = o,
                t = Ws(e, o))),
            t === 1)
            throw n = Br,
            on(e, 0),
            Et(e, r),
            De(e, ge()),
            n;
        if (t === 6)
            Et(e, r);
        else {
            if (o = e.current.alternate,
                !(r & 30) && !Wp(o) && (t = Gi(e, r),
                    t === 2 && (s = us(e),
                        s !== 0 && (r = s,
                            t = Ws(e, s))),
                    t === 1))
                throw n = Br,
                on(e, 0),
                Et(e, r),
                De(e, ge()),
                n;
            switch (e.finishedWork = o,
            e.finishedLanes = r,
            t) {
                case 0:
                case 1:
                    throw Error($(345));
                case 2:
                    en(e, Re, mt);
                    break;
                case 3:
                    if (Et(e, r),
                        (r & 130023424) === r && (t = Tl + 500 - ge(),
                            10 < t)) {
                        if ($i(e, 0) !== 0)
                            break;
                        if (o = e.suspendedLanes,
                            (o & r) !== r) {
                            $e(),
                                e.pingedLanes |= e.suspendedLanes & o;
                            break
                        }
                        e.timeoutHandle = xs(en.bind(null, e, Re, mt), t);
                        break
                    }
                    en(e, Re, mt);
                    break;
                case 4:
                    if (Et(e, r),
                        (r & 4194240) === r)
                        break;
                    for (t = e.eventTimes,
                        o = -1; 0 < r;) {
                        var l = 31 - ot(r);
                        s = 1 << l,
                            l = t[l],
                            l > o && (o = l),
                            r &= ~s
                    }
                    if (r = o,
                        r = ge() - r,
                        r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Np(r / 1960)) - r,
                        10 < r) {
                        e.timeoutHandle = xs(en.bind(null, e, Re, mt), r);
                        break
                    }
                    en(e, Re, mt);
                    break;
                case 5:
                    en(e, Re, mt);
                    break;
                default:
                    throw Error($(329))
            }
        }
    }
    return De(e, ge()),
        e.callbackNode === n ? ld.bind(null, e) : null
}
function Ws(e, t) {
    var n = vr;
    return e.current.memoizedState.isDehydrated && (on(e, t).flags |= 256),
        e = Gi(e, t),
        e !== 2 && (t = Re,
            Re = n,
            t !== null && Bs(t)),
        e
}
function Bs(e) {
    Re === null ? Re = e : Re.push.apply(Re, e)
}
function Wp(e) {
    for (var t = e; ;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
                n !== null))
                for (var r = 0; r < n.length; r++) {
                    var o = n[r]
                        , s = o.getSnapshot;
                    o = o.value;
                    try {
                        if (!lt(s(), o))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
            t.subtreeFlags & 16384 && n !== null)
            n.return = t,
                t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
                t = t.sibling
        }
    }
    return !0
}
function Et(e, t) {
    for (t &= ~Il,
        t &= ~uo,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes; 0 < t;) {
        var n = 31 - ot(t)
            , r = 1 << n;
        e[n] = -1,
            t &= ~r
    }
}
function qa(e) {
    if (ee & 6)
        throw Error($(327));
    Bn();
    var t = $i(e, 0);
    if (!(t & 1))
        return De(e, ge()),
            null;
    var n = Gi(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = us(e);
        r !== 0 && (t = r,
            n = Ws(e, r))
    }
    if (n === 1)
        throw n = Br,
        on(e, 0),
        Et(e, t),
        De(e, ge()),
        n;
    if (n === 6)
        throw Error($(345));
    return e.finishedWork = e.current.alternate,
        e.finishedLanes = t,
        en(e, Re, mt),
        De(e, ge()),
        null
}
function El(e, t) {
    var n = ee;
    ee |= 1;
    try {
        return e(t)
    } finally {
        ee = n,
            ee === 0 && (Vn = ge() + 500,
                so && Xt())
    }
}
function dn(e) {
    Lt !== null && Lt.tag === 0 && !(ee & 6) && Bn();
    var t = ee;
    ee |= 1;
    var n = Ge.transition
        , r = re;
    try {
        if (Ge.transition = null,
            re = 1,
            e)
            return e()
    } finally {
        re = r,
            Ge.transition = n,
            ee = t,
            !(ee & 6) && Xt()
    }
}
function Ml() {
    Ae = $n.current,
        ae($n)
}
function on(e, t) {
    e.finishedWork = null,
        e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
        hp(n)),
        xe !== null)
        for (n = xe.return; n !== null;) {
            var r = n;
            switch (dl(r),
            r.tag) {
                case 1:
                    r = r.type.childContextTypes,
                        r != null && Wi();
                    break;
                case 3:
                    Kn(),
                        ae(We),
                        ae(Me),
                        kl();
                    break;
                case 5:
                    vl(r);
                    break;
                case 4:
                    Kn();
                    break;
                case 13:
                    ae(de);
                    break;
                case 19:
                    ae(de);
                    break;
                case 10:
                    ml(r.type._context);
                    break;
                case 22:
                case 23:
                    Ml()
            }
            n = n.return
        }
    if (we = e,
        xe = e = At(e.current, null),
        Ce = Ae = t,
        je = 0,
        Br = null,
        Il = uo = un = 0,
        Re = vr = null,
        nn !== null) {
        for (t = 0; t < nn.length; t++)
            if (n = nn[t],
                r = n.interleaved,
                r !== null) {
                n.interleaved = null;
                var o = r.next
                    , s = n.pending;
                if (s !== null) {
                    var l = s.next;
                    s.next = o,
                        r.next = l
                }
                n.pending = r
            }
        nn = null
    }
    return e
}
function ad(e, t) {
    do {
        var n = xe;
        try {
            if (hl(),
                bi.current = Ki,
                qi) {
                for (var r = fe.memoizedState; r !== null;) {
                    var o = r.queue;
                    o !== null && (o.pending = null),
                        r = r.next
                }
                qi = !1
            }
            if (cn = 0,
                Se = ke = fe = null,
                yr = !1,
                Rr = 0,
                _l.current = null,
                n === null || n.return === null) {
                je = 1,
                    Br = t,
                    xe = null;
                break
            }
            e: {
                var s = e
                    , l = n.return
                    , a = n
                    , c = t;
                if (t = Ce,
                    a.flags |= 32768,
                    c !== null && typeof c == "object" && typeof c.then == "function") {
                    var u = c
                        , h = a
                        , g = h.tag;
                    if (!(h.mode & 1) && (g === 0 || g === 11 || g === 15)) {
                        var f = h.alternate;
                        f ? (h.updateQueue = f.updateQueue,
                            h.memoizedState = f.memoizedState,
                            h.lanes = f.lanes) : (h.updateQueue = null,
                                h.memoizedState = null)
                    }
                    var x = $a(l);
                    if (x !== null) {
                        x.flags &= -257,
                            Fa(x, l, a, s, t),
                            x.mode & 1 && La(s, u, t),
                            t = x,
                            c = u;
                        var y = t.updateQueue;
                        if (y === null) {
                            var S = new Set;
                            S.add(c),
                                t.updateQueue = S
                        } else
                            y.add(c);
                        break e
                    } else {
                        if (!(t & 1)) {
                            La(s, u, t),
                                Ll();
                            break e
                        }
                        c = Error($(426))
                    }
                } else if (ce && a.mode & 1) {
                    var b = $a(l);
                    if (b !== null) {
                        !(b.flags & 65536) && (b.flags |= 256),
                            Fa(b, l, a, s, t),
                            fl(Xn(c, a));
                        break e
                    }
                }
                s = c = Xn(c, a),
                    je !== 4 && (je = 2),
                    vr === null ? vr = [s] : vr.push(s),
                    s = l;
                do {
                    switch (s.tag) {
                        case 3:
                            s.flags |= 65536,
                                t &= -t,
                                s.lanes |= t;
                            var p = Yu(s, c, t);
                            Ca(s, p);
                            break e;
                        case 1:
                            a = c;
                            var d = s.type
                                , m = s.stateNode;
                            if (!(s.flags & 128) && (typeof d.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (Bt === null || !Bt.has(m)))) {
                                s.flags |= 65536,
                                    t &= -t,
                                    s.lanes |= t;
                                var v = qu(s, a, t);
                                Ca(s, v);
                                break e
                            }
                    }
                    s = s.return
                } while (s !== null)
            }
            dd(n)
        } catch (k) {
            t = k,
                xe === n && n !== null && (xe = n = n.return);
            continue
        }
        break
    } while (!0)
}
function cd() {
    var e = Xi.current;
    return Xi.current = Ki,
        e === null ? Ki : e
}
function Ll() {
    (je === 0 || je === 3 || je === 2) && (je = 4),
        we === null || !(un & 268435455) && !(uo & 268435455) || Et(we, Ce)
}
function Gi(e, t) {
    var n = ee;
    ee |= 2;
    var r = cd();
    (we !== e || Ce !== t) && (mt = null,
        on(e, t));
    do
        try {
            Bp();
            break
        } catch (o) {
            ad(e, o)
        }
    while (!0);
    if (hl(),
        ee = n,
        Xi.current = r,
        xe !== null)
        throw Error($(261));
    return we = null,
        Ce = 0,
        je
}
function Bp() {
    for (; xe !== null;)
        ud(xe)
}
function Dp() {
    for (; xe !== null && !df();)
        ud(xe)
}
function ud(e) {
    var t = pd(e.alternate, e, Ae);
    e.memoizedProps = e.pendingProps,
        t === null ? dd(e) : xe = t,
        _l.current = null
}
function dd(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
            t.flags & 32768) {
            if (n = $p(n, t),
                n !== null) {
                n.flags &= 32767,
                    xe = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                    e.subtreeFlags = 0,
                    e.deletions = null;
            else {
                je = 6,
                    xe = null;
                return
            }
        } else if (n = Lp(n, t, Ae),
            n !== null) {
            xe = n;
            return
        }
        if (t = t.sibling,
            t !== null) {
            xe = t;
            return
        }
        xe = t = e
    } while (t !== null);
    je === 0 && (je = 5)
}
function en(e, t, n) {
    var r = re
        , o = Ge.transition;
    try {
        Ge.transition = null,
            re = 1,
            Ap(e, t, n, r)
    } finally {
        Ge.transition = o,
            re = r
    }
    return null
}
function Ap(e, t, n, r) {
    do
        Bn();
    while (Lt !== null);
    if (ee & 6)
        throw Error($(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
        e.finishedLanes = 0,
        n === e.current)
        throw Error($(177));
    e.callbackNode = null,
        e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (jf(e, s),
        e === we && (xe = we = null,
            Ce = 0),
        !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ui || (ui = !0,
            hd(Li, function () {
                return Bn(),
                    null
            })),
        s = (n.flags & 15990) !== 0,
        n.subtreeFlags & 15990 || s) {
        s = Ge.transition,
            Ge.transition = null;
        var l = re;
        re = 1;
        var a = ee;
        ee |= 4,
            _l.current = null,
            Pp(e, n),
            od(n, e),
            lp(gs),
            Fi = !!ms,
            gs = ms = null,
            e.current = n,
            Rp(n),
            ff(),
            ee = a,
            re = l,
            Ge.transition = s
    } else
        e.current = n;
    if (ui && (ui = !1,
        Lt = e,
        Qi = o),
        s = e.pendingLanes,
        s === 0 && (Bt = null),
        mf(n.stateNode),
        De(e, ge()),
        t !== null)
        for (r = e.onRecoverableError,
            n = 0; n < t.length; n++)
            o = t[n],
                r(o.value, {
                    componentStack: o.stack,
                    digest: o.digest
                });
    if (Vi)
        throw Vi = !1,
        e = Rs,
        Rs = null,
        e;
    return Qi & 1 && e.tag !== 0 && Bn(),
        s = e.pendingLanes,
        s & 1 ? e === Ns ? kr++ : (kr = 0,
            Ns = e) : kr = 0,
        Xt(),
        null
}
function Bn() {
    if (Lt !== null) {
        var e = Yc(Qi)
            , t = Ge.transition
            , n = re;
        try {
            if (Ge.transition = null,
                re = 16 > e ? 16 : e,
                Lt === null)
                var r = !1;
            else {
                if (e = Lt,
                    Lt = null,
                    Qi = 0,
                    ee & 6)
                    throw Error($(331));
                var o = ee;
                for (ee |= 4,
                    N = e.current; N !== null;) {
                    var s = N
                        , l = s.child;
                    if (N.flags & 16) {
                        var a = s.deletions;
                        if (a !== null) {
                            for (var c = 0; c < a.length; c++) {
                                var u = a[c];
                                for (N = u; N !== null;) {
                                    var h = N;
                                    switch (h.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            xr(8, h, s)
                                    }
                                    var g = h.child;
                                    if (g !== null)
                                        g.return = h,
                                            N = g;
                                    else
                                        for (; N !== null;) {
                                            h = N;
                                            var f = h.sibling
                                                , x = h.return;
                                            if (nd(h),
                                                h === u) {
                                                N = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = x,
                                                    N = f;
                                                break
                                            }
                                            N = x
                                        }
                                }
                            }
                            var y = s.alternate;
                            if (y !== null) {
                                var S = y.child;
                                if (S !== null) {
                                    y.child = null;
                                    do {
                                        var b = S.sibling;
                                        S.sibling = null,
                                            S = b
                                    } while (S !== null)
                                }
                            }
                            N = s
                        }
                    }
                    if (s.subtreeFlags & 2064 && l !== null)
                        l.return = s,
                            N = l;
                    else
                        e: for (; N !== null;) {
                            if (s = N,
                                s.flags & 2048)
                                switch (s.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        xr(9, s, s.return)
                                }
                            var p = s.sibling;
                            if (p !== null) {
                                p.return = s.return,
                                    N = p;
                                break e
                            }
                            N = s.return
                        }
                }
                var d = e.current;
                for (N = d; N !== null;) {
                    l = N;
                    var m = l.child;
                    if (l.subtreeFlags & 2064 && m !== null)
                        m.return = l,
                            N = m;
                    else
                        e: for (l = d; N !== null;) {
                            if (a = N,
                                a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            co(9, a)
                                    }
                                } catch (k) {
                                    me(a, a.return, k)
                                }
                            if (a === l) {
                                N = null;
                                break e
                            }
                            var v = a.sibling;
                            if (v !== null) {
                                v.return = a.return,
                                    N = v;
                                break e
                            }
                            N = a.return
                        }
                }
                if (ee = o,
                    Xt(),
                    ft && typeof ft.onPostCommitFiberRoot == "function")
                    try {
                        ft.onPostCommitFiberRoot(to, e)
                    } catch { }
                r = !0
            }
            return r
        } finally {
            re = n,
                Ge.transition = t
        }
    }
    return !1
}
function Ka(e, t, n) {
    t = Xn(n, t),
        t = Yu(e, t, 1),
        e = Wt(e, t, 1),
        t = $e(),
        e !== null && (Ar(e, 1, t),
            De(e, t))
}
function me(e, t, n) {
    if (e.tag === 3)
        Ka(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                Ka(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Bt === null || !Bt.has(r))) {
                    e = Xn(n, e),
                        e = qu(t, e, 1),
                        t = Wt(t, e, 1),
                        e = $e(),
                        t !== null && (Ar(t, 1, e),
                            De(t, e));
                    break
                }
            }
            t = t.return
        }
}
function Op(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
        t = $e(),
        e.pingedLanes |= e.suspendedLanes & n,
        we === e && (Ce & n) === n && (je === 4 || je === 3 && (Ce & 130023424) === Ce && 500 > ge() - Tl ? on(e, 0) : Il |= n),
        De(e, t)
}
function fd(e, t) {
    t === 0 && (e.mode & 1 ? (t = ei,
        ei <<= 1,
        !(ei & 130023424) && (ei = 4194304)) : t = 1);
    var n = $e();
    e = bt(e, t),
        e !== null && (Ar(e, t, n),
            De(e, n))
}
function Hp(e) {
    var t = e.memoizedState
        , n = 0;
    t !== null && (n = t.retryLane),
        fd(e, n)
}
function Up(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var r = e.stateNode
                , o = e.memoizedState;
            o !== null && (n = o.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        default:
            throw Error($(314))
    }
    r !== null && r.delete(t),
        fd(e, n)
}
var pd;
pd = function (e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || We.current)
            Ne = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Ne = !1,
                    Mp(e, t, n);
            Ne = !!(e.flags & 131072)
        }
    else
        Ne = !1,
            ce && t.flags & 1048576 && yu(t, Ai, t.index);
    switch (t.lanes = 0,
    t.tag) {
        case 2:
            var r = t.type;
            zi(e, t),
                e = t.pendingProps;
            var o = Un(t, Me.current);
            Wn(t, n),
                o = Sl(null, t, r, e, o, n);
            var s = bl();
            return t.flags |= 1,
                typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1,
                    t.memoizedState = null,
                    t.updateQueue = null,
                    Be(r) ? (s = !0,
                        Bi(t)) : s = !1,
                    t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
                    yl(t),
                    o.updater = ao,
                    t.stateNode = o,
                    o._reactInternals = t,
                    zs(t, r, e, n),
                    t = Is(null, t, r, !0, s, n)) : (t.tag = 0,
                        ce && s && ul(t),
                        Le(null, t, o, n),
                        t = t.child),
                t;
        case 16:
            r = t.elementType;
            e: {
                switch (zi(e, t),
                e = t.pendingProps,
                o = r._init,
                r = o(r._payload),
                t.type = r,
                o = t.tag = qp(r),
                e = tt(r, e),
                o) {
                    case 0:
                        t = _s(null, t, r, e, n);
                        break e;
                    case 1:
                        t = Na(null, t, r, e, n);
                        break e;
                    case 11:
                        t = Pa(null, t, r, e, n);
                        break e;
                    case 14:
                        t = Ra(null, t, r, tt(r.type, e), n);
                        break e
                }
                throw Error($(306, r, ""))
            }
            return t;
        case 0:
            return r = t.type,
                o = t.pendingProps,
                o = t.elementType === r ? o : tt(r, o),
                _s(e, t, r, o, n);
        case 1:
            return r = t.type,
                o = t.pendingProps,
                o = t.elementType === r ? o : tt(r, o),
                Na(e, t, r, o, n);
        case 3:
            e: {
                if (Qu(t),
                    e === null)
                    throw Error($(387));
                r = t.pendingProps,
                    s = t.memoizedState,
                    o = s.element,
                    bu(e, t),
                    Ui(t, r, null, n);
                var l = t.memoizedState;
                if (r = l.element,
                    s.isDehydrated)
                    if (s = {
                        element: r,
                        isDehydrated: !1,
                        cache: l.cache,
                        pendingSuspenseBoundaries: l.pendingSuspenseBoundaries,
                        transitions: l.transitions
                    },
                        t.updateQueue.baseState = s,
                        t.memoizedState = s,
                        t.flags & 256) {
                        o = Xn(Error($(423)), t),
                            t = Wa(e, t, r, n, o);
                        break e
                    } else if (r !== o) {
                        o = Xn(Error($(424)), t),
                            t = Wa(e, t, r, n, o);
                        break e
                    } else
                        for (Oe = Nt(t.stateNode.containerInfo.firstChild),
                            Ue = t,
                            ce = !0,
                            it = null,
                            n = ju(t, null, r, n),
                            t.child = n; n;)
                            n.flags = n.flags & -3 | 4096,
                                n = n.sibling;
                else {
                    if (Yn(),
                        r === o) {
                        t = wt(e, t, n);
                        break e
                    }
                    Le(e, t, r, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return wu(t),
                e === null && Ss(t),
                r = t.type,
                o = t.pendingProps,
                s = e !== null ? e.memoizedProps : null,
                l = o.children,
                ys(r, o) ? l = null : s !== null && ys(r, s) && (t.flags |= 32),
                Vu(e, t),
                Le(e, t, l, n),
                t.child;
        case 6:
            return e === null && Ss(t),
                null;
        case 13:
            return Gu(e, t, n);
        case 4:
            return xl(t, t.stateNode.containerInfo),
                r = t.pendingProps,
                e === null ? t.child = qn(t, null, r, n) : Le(e, t, r, n),
                t.child;
        case 11:
            return r = t.type,
                o = t.pendingProps,
                o = t.elementType === r ? o : tt(r, o),
                Pa(e, t, r, o, n);
        case 7:
            return Le(e, t, t.pendingProps, n),
                t.child;
        case 8:
            return Le(e, t, t.pendingProps.children, n),
                t.child;
        case 12:
            return Le(e, t, t.pendingProps.children, n),
                t.child;
        case 10:
            e: {
                if (r = t.type._context,
                    o = t.pendingProps,
                    s = t.memoizedProps,
                    l = o.value,
                    se(Oi, r._currentValue),
                    r._currentValue = l,
                    s !== null)
                    if (lt(s.value, l)) {
                        if (s.children === o.children && !We.current) {
                            t = wt(e, t, n);
                            break e
                        }
                    } else
                        for (s = t.child,
                            s !== null && (s.return = t); s !== null;) {
                            var a = s.dependencies;
                            if (a !== null) {
                                l = s.child;
                                for (var c = a.firstContext; c !== null;) {
                                    if (c.context === r) {
                                        if (s.tag === 1) {
                                            c = kt(-1, n & -n),
                                                c.tag = 2;
                                            var u = s.updateQueue;
                                            if (u !== null) {
                                                u = u.shared;
                                                var h = u.pending;
                                                h === null ? c.next = c : (c.next = h.next,
                                                    h.next = c),
                                                    u.pending = c
                                            }
                                        }
                                        s.lanes |= n,
                                            c = s.alternate,
                                            c !== null && (c.lanes |= n),
                                            bs(s.return, n, t),
                                            a.lanes |= n;
                                        break
                                    }
                                    c = c.next
                                }
                            } else if (s.tag === 10)
                                l = s.type === t.type ? null : s.child;
                            else if (s.tag === 18) {
                                if (l = s.return,
                                    l === null)
                                    throw Error($(341));
                                l.lanes |= n,
                                    a = l.alternate,
                                    a !== null && (a.lanes |= n),
                                    bs(l, n, t),
                                    l = s.sibling
                            } else
                                l = s.child;
                            if (l !== null)
                                l.return = s;
                            else
                                for (l = s; l !== null;) {
                                    if (l === t) {
                                        l = null;
                                        break
                                    }
                                    if (s = l.sibling,
                                        s !== null) {
                                        s.return = l.return,
                                            l = s;
                                        break
                                    }
                                    l = l.return
                                }
                            s = l
                        }
                Le(e, t, o.children, n),
                    t = t.child
            }
            return t;
        case 9:
            return o = t.type,
                r = t.pendingProps.children,
                Wn(t, n),
                o = Ze(o),
                r = r(o),
                t.flags |= 1,
                Le(e, t, r, n),
                t.child;
        case 14:
            return r = t.type,
                o = tt(r, t.pendingProps),
                o = tt(r.type, o),
                Ra(e, t, r, o, n);
        case 15:
            return Ku(e, t, t.type, t.pendingProps, n);
        case 17:
            return r = t.type,
                o = t.pendingProps,
                o = t.elementType === r ? o : tt(r, o),
                zi(e, t),
                t.tag = 1,
                Be(r) ? (e = !0,
                    Bi(t)) : e = !1,
                Wn(t, n),
                Uu(t, r, o),
                zs(t, r, o, n),
                Is(null, t, r, !0, e, n);
        case 19:
            return Zu(e, t, n);
        case 22:
            return Xu(e, t, n)
    }
    throw Error($(156, t.tag))
}
    ;
function hd(e, t) {
    return Ac(e, t)
}
function Yp(e, t, n, r) {
    this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = r,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
}
function Qe(e, t, n, r) {
    return new Yp(e, t, n, r)
}
function $l(e) {
    return e = e.prototype,
        !(!e || !e.isReactComponent)
}
function qp(e) {
    if (typeof e == "function")
        return $l(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
            e === Zs)
            return 11;
        if (e === Js)
            return 14
    }
    return 2
}
function At(e, t) {
    var n = e.alternate;
    return n === null ? (n = Qe(e.tag, t, e.key, e.mode),
        n.elementType = e.elementType,
        n.type = e.type,
        n.stateNode = e.stateNode,
        n.alternate = e,
        e.alternate = n) : (n.pendingProps = t,
            n.type = e.type,
            n.flags = 0,
            n.subtreeFlags = 0,
            n.deletions = null),
        n.flags = e.flags & 14680064,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n
}
function Ii(e, t, n, r, o, s) {
    var l = 2;
    if (r = e,
        typeof e == "function")
        $l(e) && (l = 1);
    else if (typeof e == "string")
        l = 5;
    else
        e: switch (e) {
            case bn:
                return sn(n.children, o, s, t);
            case Gs:
                l = 8,
                    o |= 8;
                break;
            case Vo:
                return e = Qe(12, n, t, o | 2),
                    e.elementType = Vo,
                    e.lanes = s,
                    e;
            case Qo:
                return e = Qe(13, n, t, o),
                    e.elementType = Qo,
                    e.lanes = s,
                    e;
            case Go:
                return e = Qe(19, n, t, o),
                    e.elementType = Go,
                    e.lanes = s,
                    e;
            case wc:
                return fo(n, o, s, t);
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                        case Sc:
                            l = 10;
                            break e;
                        case bc:
                            l = 9;
                            break e;
                        case Zs:
                            l = 11;
                            break e;
                        case Js:
                            l = 14;
                            break e;
                        case _t:
                            l = 16,
                                r = null;
                            break e
                    }
                throw Error($(130, e == null ? e : typeof e, ""))
        }
    return t = Qe(l, n, t, o),
        t.elementType = e,
        t.type = r,
        t.lanes = s,
        t
}
function sn(e, t, n, r) {
    return e = Qe(7, e, r, t),
        e.lanes = n,
        e
}
function fo(e, t, n, r) {
    return e = Qe(22, e, r, t),
        e.elementType = wc,
        e.lanes = n,
        e.stateNode = {
            isHidden: !1
        },
        e
}
function Oo(e, t, n) {
    return e = Qe(6, e, null, t),
        e.lanes = n,
        e
}
function Ho(e, t, n) {
    return t = Qe(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = n,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
}
function Kp(e, t, n, r, o) {
    this.tag = t,
        this.containerInfo = e,
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.pendingContext = this.context = null,
        this.callbackPriority = 0,
        this.eventTimes = bo(0),
        this.expirationTimes = bo(-1),
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = bo(0),
        this.identifierPrefix = r,
        this.onRecoverableError = o,
        this.mutableSourceEagerHydrationData = null
}
function Fl(e, t, n, r, o, s, l, a, c) {
    return e = new Kp(e, t, n, a, c),
        t === 1 ? (t = 1,
            s === !0 && (t |= 8)) : t = 0,
        s = Qe(3, null, null, t),
        e.current = s,
        s.stateNode = e,
        s.memoizedState = {
            element: r,
            isDehydrated: n,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        },
        yl(s),
        e
}
function Xp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Sn,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function md(e) {
    if (!e)
        return Ut;
    e = e._reactInternals;
    e: {
        if (hn(e) !== e || e.tag !== 1)
            throw Error($(170));
        var t = e;
        do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (Be(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error($(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Be(n))
            return mu(e, n, t)
    }
    return t
}
function gd(e, t, n, r, o, s, l, a, c) {
    return e = Fl(n, r, !0, e, o, s, l, a, c),
        e.context = md(null),
        n = e.current,
        r = $e(),
        o = Dt(n),
        s = kt(r, o),
        s.callback = t ?? null,
        Wt(n, s, o),
        e.current.lanes = o,
        Ar(e, o, r),
        De(e, r),
        e
}
function po(e, t, n, r) {
    var o = t.current
        , s = $e()
        , l = Dt(o);
    return n = md(n),
        t.context === null ? t.context = n : t.pendingContext = n,
        t = kt(s, l),
        t.payload = {
            element: e
        },
        r = r === void 0 ? null : r,
        r !== null && (t.callback = r),
        e = Wt(o, t, l),
        e !== null && (st(e, o, l, s),
            Si(e, o, l)),
        l
}
function Zi(e) {
    if (e = e.current,
        !e.child)
        return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}
function Xa(e, t) {
    if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Pl(e, t) {
    Xa(e, t),
        (e = e.alternate) && Xa(e, t)
}
function Vp() {
    return null
}
var yd = typeof reportError == "function" ? reportError : function (e) {
    console.error(e)
}
    ;
function Rl(e) {
    this._internalRoot = e
}
ho.prototype.render = Rl.prototype.render = function (e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error($(409));
    po(e, t, null, null)
}
    ;
ho.prototype.unmount = Rl.prototype.unmount = function () {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        dn(function () {
            po(null, e, null, null)
        }),
            t[St] = null
    }
}
    ;
function ho(e) {
    this._internalRoot = e
}
ho.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
        var t = Xc();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Tt.length && t !== 0 && t < Tt[n].priority; n++)
            ;
        Tt.splice(n, 0, e),
            n === 0 && Qc(e)
    }
}
    ;
function Nl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function mo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function Va() { }
function Qp(e, t, n, r, o) {
    if (o) {
        if (typeof r == "function") {
            var s = r;
            r = function () {
                var u = Zi(l);
                s.call(u)
            }
        }
        var l = gd(t, r, e, 0, null, !1, !1, "", Va);
        return e._reactRootContainer = l,
            e[St] = l.current,
            Mr(e.nodeType === 8 ? e.parentNode : e),
            dn(),
            l
    }
    for (; o = e.lastChild;)
        e.removeChild(o);
    if (typeof r == "function") {
        var a = r;
        r = function () {
            var u = Zi(c);
            a.call(u)
        }
    }
    var c = Fl(e, 0, !1, null, null, !1, !1, "", Va);
    return e._reactRootContainer = c,
        e[St] = c.current,
        Mr(e.nodeType === 8 ? e.parentNode : e),
        dn(function () {
            po(t, c, n, r)
        }),
        c
}
function go(e, t, n, r, o) {
    var s = n._reactRootContainer;
    if (s) {
        var l = s;
        if (typeof o == "function") {
            var a = o;
            o = function () {
                var c = Zi(l);
                a.call(c)
            }
        }
        po(t, l, e, o)
    } else
        l = Qp(n, t, e, o, r);
    return Zi(l)
}
qc = function (e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = ur(t.pendingLanes);
                n !== 0 && (nl(t, n | 1),
                    De(t, ge()),
                    !(ee & 6) && (Vn = ge() + 500,
                        Xt()))
            }
            break;
        case 13:
            dn(function () {
                var r = bt(e, 1);
                if (r !== null) {
                    var o = $e();
                    st(r, e, 1, o)
                }
            }),
                Pl(e, 1)
    }
}
    ;
rl = function (e) {
    if (e.tag === 13) {
        var t = bt(e, 134217728);
        if (t !== null) {
            var n = $e();
            st(t, e, 134217728, n)
        }
        Pl(e, 134217728)
    }
}
    ;
Kc = function (e) {
    if (e.tag === 13) {
        var t = Dt(e)
            , n = bt(e, t);
        if (n !== null) {
            var r = $e();
            st(n, e, t, r)
        }
        Pl(e, t)
    }
}
    ;
Xc = function () {
    return re
}
    ;
Vc = function (e, t) {
    var n = re;
    try {
        return re = e,
            t()
    } finally {
        re = n
    }
}
    ;
ls = function (e, t, n) {
    switch (t) {
        case "input":
            if (es(e, n),
                t = n.name,
                n.type === "radio" && t != null) {
                for (n = e; n.parentNode;)
                    n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
                    t = 0; t < n.length; t++) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                        var o = oo(r);
                        if (!o)
                            throw Error($(90));
                        Cc(r),
                            es(r, o)
                    }
                }
            }
            break;
        case "textarea":
            Ic(e, n);
            break;
        case "select":
            t = n.value,
                t != null && Fn(e, !!n.multiple, t, !1)
    }
}
    ;
Pc = El;
Rc = dn;
var Gp = {
    usingClientEntryPoint: !1,
    Events: [Hr, _n, oo, $c, Fc, El]
}
    , lr = {
        findFiberByHostInstance: tn,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    }
    , Zp = {
        bundleType: lr.bundleType,
        version: lr.version,
        rendererPackageName: lr.rendererPackageName,
        rendererConfig: lr.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: zt.ReactCurrentDispatcher,
        findHostInstanceByFiber: function (e) {
            return e = Bc(e),
                e === null ? null : e.stateNode
        },
        findFiberByHostInstance: lr.findFiberByHostInstance || Vp,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var di = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!di.isDisabled && di.supportsFiber)
        try {
            to = di.inject(Zp),
                ft = di
        } catch { }
}
qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Gp;
qe.createPortal = function (e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Nl(t))
        throw Error($(200));
    return Xp(e, t, null, n)
}
    ;
qe.createRoot = function (e, t) {
    if (!Nl(e))
        throw Error($(299));
    var n = !1
        , r = ""
        , o = yd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
        t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
        t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
        t = Fl(e, 1, !1, null, null, n, !1, r, o),
        e[St] = t.current,
        Mr(e.nodeType === 8 ? e.parentNode : e),
        new Rl(t)
}
    ;
qe.findDOMNode = function (e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error($(188)) : (e = Object.keys(e).join(","),
            Error($(268, e)));
    return e = Bc(t),
        e = e === null ? null : e.stateNode,
        e
}
    ;
qe.flushSync = function (e) {
    return dn(e)
}
    ;
qe.hydrate = function (e, t, n) {
    if (!mo(t))
        throw Error($(200));
    return go(null, e, t, !0, n)
}
    ;
qe.hydrateRoot = function (e, t, n) {
    if (!Nl(e))
        throw Error($(405));
    var r = n != null && n.hydratedSources || null
        , o = !1
        , s = ""
        , l = yd;
    if (n != null && (n.unstable_strictMode === !0 && (o = !0),
        n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
        n.onRecoverableError !== void 0 && (l = n.onRecoverableError)),
        t = gd(t, null, e, 1, n ?? null, o, !1, s, l),
        e[St] = t.current,
        Mr(e),
        r)
        for (e = 0; e < r.length; e++)
            n = r[e],
                o = n._getVersion,
                o = o(n._source),
                t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(n, o);
    return new ho(t)
}
    ;
qe.render = function (e, t, n) {
    if (!mo(t))
        throw Error($(200));
    return go(null, e, t, !1, n)
}
    ;
qe.unmountComponentAtNode = function (e) {
    if (!mo(e))
        throw Error($(40));
    return e._reactRootContainer ? (dn(function () {
        go(null, null, e, !1, function () {
            e._reactRootContainer = null,
                e[St] = null
        })
    }),
        !0) : !1
}
    ;
qe.unstable_batchedUpdates = El;
qe.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
    if (!mo(n))
        throw Error($(200));
    if (e == null || e._reactInternals === void 0)
        throw Error($(38));
    return go(e, t, n, !1, r)
}
    ;
qe.version = "18.3.1-next-f1338f8080-20240426";
function xd() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xd)
        } catch (e) {
            console.error(e)
        }
}
xd(),
    xc.exports = qe;
var Jp = xc.exports
    , Qa = Jp;
Ko.createRoot = Qa.createRoot,
    Ko.hydrateRoot = Qa.hydrateRoot;
const vd = {
    amoled: {
        id: "amoled",
        bg: "#000000",
        bg2: "#0a0a0a",
        s1: "rgba(255,255,255,0.05)",
        s2: "rgba(255,255,255,0.08)",
        s3: "rgba(255,255,255,0.12)",
        b1: "rgba(255,255,255,0.09)",
        b2: "rgba(255,255,255,0.16)",
        b3: "rgba(255,255,255,0.28)",
        t1: "#FFFFFF",
        t2: "rgba(255,255,255,0.58)",
        t3: "rgba(255,255,255,0.32)",
        t4: "rgba(255,255,255,0.18)",
        acc: "#FFFFFF",
        accTxt: "#000000",
        accSub: "rgba(255,255,255,0.12)",
        accBd: "rgba(255,255,255,0.2)",
        nav: "rgba(8,8,8,0.9)",
        bgCss: "#000",
        ok: "#34C759",
        warn: "#FF9F0A",
        err: "#FF453A",
        okA: "rgba(52,199,89,0.12)",
        warnA: "rgba(255,159,10,0.12)",
        errA: "rgba(255,69,58,0.1)"
    },
    stitch: {
        id: "stitch",
        bg: "#050c1a",
        bg2: "#070f22",
        s1: "rgba(100,160,255,0.07)",
        s2: "rgba(100,160,255,0.11)",
        s3: "rgba(100,160,255,0.16)",
        b1: "rgba(100,160,255,0.12)",
        b2: "rgba(100,160,255,0.22)",
        b3: "rgba(100,160,255,0.4)",
        t1: "#E8F4FF",
        t2: "rgba(232,244,255,0.58)",
        t3: "rgba(232,244,255,0.32)",
        t4: "rgba(232,244,255,0.18)",
        acc: "#4F86D8",
        accTxt: "#FFFFFF",
        accSub: "rgba(79,134,216,0.15)",
        accBd: "rgba(79,134,216,0.3)",
        nav: "rgba(5,12,26,0.88)",
        bgCss: "#050c1a",
        ok: "#34C759",
        warn: "#FF9F0A",
        err: "#FF453A",
        okA: "rgba(52,199,89,0.12)",
        warnA: "rgba(255,159,10,0.12)",
        errA: "rgba(255,69,58,0.1)"
    },
    light: {
        id: "light",
        bg: "#F4F5F7",
        bg2: "#FFFFFF",
        s1: "rgba(16,19,26,0.035)",
        s2: "rgba(16,19,26,0.06)",
        s3: "rgba(16,19,26,0.09)",
        b1: "rgba(16,19,26,0.09)",
        b2: "rgba(16,19,26,0.15)",
        b3: "rgba(16,19,26,0.32)",
        t1: "#101319",
        t2: "rgba(16,19,26,0.62)",
        t3: "rgba(16,19,26,0.42)",
        t4: "rgba(16,19,26,0.24)",
        acc: "#101319",
        accTxt: "#FFFFFF",
        accSub: "rgba(16,19,26,0.07)",
        accBd: "rgba(16,19,26,0.16)",
        nav: "rgba(255,255,255,0.86)",
        bgCss: "#F4F5F7",
        ok: "#12894A",
        warn: "#B46A00",
        err: "#C62B23",
        okA: "rgba(18,137,74,0.1)",
        warnA: "rgba(180,106,0,0.1)",
        errA: "rgba(198,43,35,0.08)"
    }
}
    , Ds = w.createContext(vd.amoled)
    , D = () => w.useContext(Ds)
    , kd = w.createContext(null)
    , mn = () => w.useContext(kd)
    , M = {
        Bot: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [i.jsx("rect", {
                x: "3",
                y: "8",
                width: "18",
                height: "13",
                rx: "2.5"
            }), i.jsx("path", {
                d: "M9 11v3M15 11v3M9.5 12.5h5"
            }), i.jsx("circle", {
                cx: "12",
                cy: "4.5",
                r: "1.5"
            }), i.jsx("line", {
                x1: "12",
                y1: "6",
                x2: "12",
                y2: "8"
            })]
        }),
        Card: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("rect", {
                x: "2",
                y: "5",
                width: "20",
                height: "14",
                rx: "2.5"
            }), i.jsx("line", {
                x1: "2",
                y1: "10",
                x2: "22",
                y2: "10"
            }), i.jsx("line", {
                x1: "6",
                y1: "15",
                x2: "10",
                y2: "15"
            })]
        }),
        Lock: ({ s: e = 15, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("rect", {
                x: "5",
                y: "10",
                width: "14",
                height: "11",
                rx: "2"
            }), i.jsx("path", {
                d: "M8 10V6.5a4 4 0 018 0V10"
            })]
        }),
        Check: ({ s: e = 13, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "2.3",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: i.jsx("path", {
                d: "M20 6L9 17l-5-5"
            })
        }),
        X: ({ s: e = 13, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "2",
            strokeLinecap: "round",
            children: i.jsx("path", {
                d: "M18 6L6 18M6 6l12 12"
            })
        }),
        Plus: ({ s: e = 14, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "2",
            strokeLinecap: "round",
            children: i.jsx("path", {
                d: "M12 5v14M5 12h14"
            })
        }),
        Trash: ({ s: e = 14, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("path", {
                d: "M3 6h18M8 6V4h8v2M5 6l1 13h12l1-13"
            }), i.jsx("path", {
                d: "M10 10v5M14 10v5"
            })]
        }),
        Right: ({ s: e = 14, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.8",
            strokeLinecap: "round",
            children: i.jsx("path", {
                d: "M9 18l6-6-6-6"
            })
        }),
        Left: ({ s: e = 14, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.8",
            strokeLinecap: "round",
            children: i.jsx("path", {
                d: "M15 18l-6-6 6-6"
            })
        }),
        User: ({ s: e = 16, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "7",
                r: "4"
            }), i.jsx("path", {
                d: "M4 20c0-3.9 3.6-7 8-7s8 3.1 8 7"
            })]
        }),
        Warn: ({ s: e = 13, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [i.jsx("path", {
                d: "M12 2L2 22h20L12 2z"
            }), i.jsx("path", {
                d: "M12 9v5M12 17.5h.01"
            })]
        }),
        Sig: ({ s: e = 13, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.8",
            strokeLinecap: "round",
            children: i.jsx("path", {
                d: "M2 20h2v-4H2zM9 20h2V12H9zM16 20h2V5l-2 1z"
            })
        }),
        Globe: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }), i.jsx("path", {
                d: "M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"
            })]
        }),
        Help: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [i.jsx("path", {
                d: "M4 14v-2a8 8 0 0116 0v2"
            }), i.jsx("path", {
                d: "M4 14h2a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1zM20 14h-2a1 1 0 00-1 1v3a1 1 0 001 1h1a1 1 0 001-1z"
            }), i.jsx("path", {
                d: "M20 19a3 3 0 01-3 3h-3"
            })]
        }),
        Info: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }), i.jsx("path", {
                d: "M12 11v5M12 8h.01"
            })]
        }),
        Theme: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }), i.jsx("path", {
                d: "M12 3v18"
            }), i.jsx("path", {
                d: "M12 3a9 9 0 010 18",
                fill: t,
                stroke: "none",
                opacity: ".22"
            })]
        }),
        Copy: ({ s: e = 15, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [i.jsx("rect", {
                x: "9",
                y: "9",
                width: "12",
                height: "12",
                rx: "2"
            }), i.jsx("path", {
                d: "M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1"
            })]
        }),
        Phone: ({ s: e = 17, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: i.jsx("path", {
                d: "M6.5 3h3l1.5 4-2 1.5a12 12 0 006.5 6.5L17 13l4 1.5v3a2 2 0 01-2.2 2A17 17 0 013.5 5.2 2 2 0 015.5 3z"
            })
        }),
        Send: ({ s: e = 17, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: i.jsx("path", {
                d: "M21 3L10.5 13.5M21 3l-6.5 18-4-8-8-4z"
            })
        }),
        Dot: ({ s: e = 16, c: t = "currentColor", on: n = !1 }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }), n && i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "4.5",
                fill: t,
                stroke: "none"
            })]
        }),
        Chart: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [i.jsx("path", {
                d: "M3 3v18h18"
            }), i.jsx("path", {
                d: "M7 15l4-5 3.5 3L20 7"
            })]
        }),
        Trend: ({ s: e = 14, c: t = "currentColor", down: n }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "2.1",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: n ? i.jsxs(i.Fragment, {
                children: [i.jsx("path", {
                    d: "M4 8l7 7 3-3 6 6"
                }), i.jsx("path", {
                    d: "M20 12v6h-6"
                })]
            }) : i.jsxs(i.Fragment, {
                children: [i.jsx("path", {
                    d: "M4 16l7-7 3 3 6-6"
                }), i.jsx("path", {
                    d: "M20 12V6h-6"
                })]
            })
        }),
        Clock: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }), i.jsx("path", {
                d: "M12 7v5.4l3.4 2"
            })]
        }),
        Team: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "9",
                cy: "8",
                r: "3.4"
            }), i.jsx("path", {
                d: "M2.5 20c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6"
            }), i.jsx("path", {
                d: "M16.5 5.4a3.4 3.4 0 010 5.2M18 14.4c2.1.8 3.5 2.9 3.5 5.6"
            })]
        }),
        Play: ({ s: e = 14, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinejoin: "round",
            children: i.jsx("path", {
                d: "M7 4.5l12 7.5-12 7.5z"
            })
        }),
        Star: ({ s: e = 14, c: t = "currentColor" }) => i.jsx("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: t,
            stroke: "none",
            children: i.jsx("path", {
                d: "M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"
            })
        }),
        Cog: ({ s: e = 18, c: t = "currentColor" }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: t,
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "3.2"
            }), i.jsx("path", {
                d: "M12 2.6v2.6M12 18.8v2.6M21.4 12h-2.6M5.2 12H2.6M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8M18.6 18.6l-1.8-1.8M7.2 7.2L5.4 5.4"
            })]
        }),
        Spin: ({ s: e = 14 }) => i.jsxs("svg", {
            width: e,
            height: e,
            viewBox: "0 0 24 24",
            fill: "none",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "9",
                stroke: "rgba(255,255,255,0.15)",
                strokeWidth: "2"
            }), i.jsx("path", {
                d: "M12 3a9 9 0 019 9",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                style: {
                    animation: "_sp .65s linear infinite",
                    transformOrigin: "12px 12px"
                }
            })]
        })
    }
    , Ga = ({ theme: e }) => {
        const t = e.id === "stitch"
            , n = e.id === "light";
        return i.jsx("style", {
            children: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    html,body{height:100%;}
    body{
      font-family:'Inter',-apple-system,sans-serif;
      font-size:14px; line-height:1.5;
      color:${e.t1};
      background:${e.bgCss};
      -webkit-font-smoothing:antialiased;
      overflow-x:hidden;
    }
    body::before{
      content:''; position:fixed; inset:0; z-index:0; pointer-events:none;
      background:${n ? `
        radial-gradient(ellipse 85% 55% at 8% -8%, rgba(16,19,26,0.05) 0%, transparent 55%),
        radial-gradient(ellipse 70% 45% at 100% 102%, rgba(16,19,26,0.04) 0%, transparent 55%),
        ${e.bgCss}
      ` : t ? `
        radial-gradient(ellipse 90% 55% at -5% -5%, rgba(59,109,193,0.35) 0%, transparent 50%),
        radial-gradient(ellipse 70% 50% at 105% 105%, rgba(8,145,178,0.22) 0%, transparent 50%),
        radial-gradient(ellipse 50% 40% at 50% 50%, rgba(30,58,138,0.18) 0%, transparent 60%),
        ${e.bgCss}
      ` : `
        radial-gradient(ellipse 70% 45% at 50% 0%, rgba(255,255,255,0.025) 0%, transparent 55%),
        #000
      `};
    }
    ${t ? `
    body::after{
      content:''; position:fixed; inset:0; z-index:0; pointer-events:none;
      background:
        radial-gradient(ellipse 40% 30% at 80% 60%, rgba(6,182,212,0.12) 0%, transparent 60%),
        radial-gradient(ellipse 30% 20% at 20% 80%, rgba(59,109,193,0.1) 0%, transparent 60%);
      animation:_bl 14s ease-in-out infinite alternate;
    }
    @keyframes _bl{from{opacity:0.6;transform:scale(1);}to{opacity:1;transform:scale(1.08);}}
    ` : ""}

    #root{position:relative;z-index:1;}

    input{
      width:100%; padding:10px 13px;
      background:${e.s1};
      border:1px solid ${e.b1};
      border-radius:10px;
      color:${e.t1};
      font-family:'Inter',-apple-system,sans-serif;
      font-size:16px; outline:none;
      backdrop-filter:blur(16px);
      -webkit-backdrop-filter:blur(16px);
      transition:border-color .15s,background .15s,box-shadow .15s;
    }
    input:focus{
      border-color:${e.b3};
      background:${e.s2};
      box-shadow:0 0 0 3px ${e.accSub};
    }
    input::placeholder{color:${e.t4};}

    @keyframes _up  {from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
    @keyframes _in  {from{opacity:0;transform:scale(.95) translateY(5px)}to{opacity:1;transform:none}}
    @keyframes _fd  {from{opacity:0}to{opacity:1}}
    @keyframes _sp  {to{transform:rotate(360deg)}}
    .u{animation:_up .28s cubic-bezier(.2,0,0,1) both}
    .i{animation:_in .22s cubic-bezier(.2,0,0,1) both}
    .f{animation:_fd .18s ease both}
    @keyframes _sh{from{transform:translateY(100%)}to{transform:none}}
    .sh{animation:_sh .3s cubic-bezier(.2,0,0,1) both}

    /* — g'ijimlanish: bukiladi, ezg'ilanadi, koptok bo'ladi — */
    @keyframes _crush{
      0%   {transform:scale(1,1) rotate(0) skewX(0);            border-radius:13px; filter:none}
      18%  {transform:scale(.97,.82) rotate(-1.5deg) skewX(-7deg); border-radius:18px}
      34%  {transform:scale(.8,.6) rotate(4deg) skewX(10deg);   border-radius:26px; filter:blur(.3px)}
      52%  {transform:scale(.58,.46) rotate(-7deg) skewX(-11deg);border-radius:38%; filter:blur(.7px)}
      70%  {transform:scale(.38,.34) rotate(9deg) skewX(7deg);  border-radius:46%; filter:blur(1.3px)}
      86%  {transform:scale(.22,.21) rotate(-11deg);            border-radius:50%; filter:blur(2px); opacity:.5}
      100% {transform:scale(.1,.1) rotate(16deg);               border-radius:50%; filter:blur(3px); opacity:0}
    }
    .crush{animation:_crush .42s cubic-bezier(.45,0,.7,.35) forwards; pointer-events:none; transform-origin:center center; will-change:transform, filter}

    /* — qator bo'shlig'i yopilishi — */
    @keyframes _fold{
      from{max-height:150px; margin-bottom:0;  opacity:1}
      to  {max-height:0;     margin-bottom:-7px; opacity:0}
    }
    .fold{animation:_fold .3s cubic-bezier(.45,0,.25,1) .3s forwards; overflow:hidden}

    /* — savat — */
    @keyframes _binPop{from{transform:translateY(74px) scale(.82); opacity:0}to{transform:none;opacity:1}}
    @keyframes _lid{0%{transform:rotate(0)}25%{transform:rotate(-38deg) translateY(-2px)}60%{transform:rotate(6deg)}100%{transform:rotate(0)}}
    @keyframes _squash{0%{transform:scaleY(1)}30%{transform:scaleY(.86) scaleX(1.07)}100%{transform:scaleY(1)}}
    @keyframes _puff{from{transform:scale(.3);opacity:.55}to{transform:scale(2.1);opacity:0}}
    .binPop{animation:_binPop .34s cubic-bezier(.18,.9,.28,1) both}
    .lidHit{animation:_lid .42s cubic-bezier(.3,0,.3,1)}
    .binHit{animation:_squash .34s cubic-bezier(.3,0,.3,1)}
    .puff{animation:_puff .45s ease-out forwards}

    /* ═══ KIRISH SAHNASI ═══ */

    /* — turgan holat: nafas olish, vazn almashishi — */
    @keyframes _breathe { 0%,100%{transform:translateY(0) scaleY(1)} 50%{transform:translateY(-.7px) scaleY(1.015)} }
    @keyframes _sway    { 0%,100%{transform:rotate(1.4deg)} 50%{transform:rotate(-1deg)} }
    @keyframes _idleArm { 0%,100%{transform:rotate(6deg)} 50%{transform:rotate(-5deg)} }

    /* — cho'kkalash (harakatdan oldin) — */
    @keyframes _crouch  { 0%{transform:translateY(0) scaleY(1) scaleX(1)} 55%{transform:translateY(2.4px) scaleY(.9) scaleX(1.06)} 100%{transform:translateY(0) scaleY(1) scaleX(1)} }

    /* — yugurish: tizza faqat oyoq ko'tarilganda bukiladi — */
    @keyframes _thighA { 0%,100%{transform:rotate(28deg)}  50%{transform:rotate(-22deg)} }
    @keyframes _thighB { 0%,100%{transform:rotate(-22deg)} 50%{transform:rotate(28deg)} }
    @keyframes _shinA  { 0%,100%{transform:rotate(-4deg)}  50%{transform:rotate(-42deg)} }
    @keyframes _shinB  { 0%,100%{transform:rotate(-42deg)} 50%{transform:rotate(-4deg)} }
    @keyframes _armA   { 0%,100%{transform:rotate(-44deg)} 50%{transform:rotate(32deg)} }
    @keyframes _armB   { 0%,100%{transform:rotate(32deg)}  50%{transform:rotate(-44deg)} }
    /* gavda: har qadamda bir marta ko'tariladi */
    @keyframes _bob    { 0%,50%,100%{transform:translateY(0)} 25%,75%{transform:translateY(-1.8px)} }
    @keyframes _lean   { 0%{transform:rotate(7deg)} 25%{transform:rotate(10deg)} 50%{transform:rotate(7deg)} 75%{transform:rotate(10deg)} 100%{transform:rotate(7deg)} }

    /* — yo'l: yuguradi, ostonada eshikka buriladi — */
    @keyframes _travel {
      0%   { left:calc(100% - 96px); transform:perspective(320px) rotateY(0deg)   scale(1);   opacity:1 }
      62%  { left:calc(100% - 60px); transform:perspective(320px) rotateY(0deg)   scale(1);   opacity:1 }
      /* burilish — yelkasi eshikka qaraydi */
      80%  { left:calc(100% - 48px); transform:perspective(320px) rotateY(-58deg) scale(.98); opacity:1 }
      92%  { left:calc(100% - 41px); transform:perspective(320px) rotateY(-80deg) scale(.94); opacity:.8 }
      100% { left:calc(100% - 37px); transform:perspective(320px) rotateY(-88deg) scale(.9);  opacity:0 }
    }
    /* soya — oyoq ostida siljiydi va yumshaydi */
    @keyframes _shadow {
      0%,50%,100% { transform:scaleX(1) scaleY(1); opacity:.2 }
      25%,75%     { transform:scaleX(.72) scaleY(.7); opacity:.1 }
    }
    /* itarilishdagi chang */
    @keyframes _kick { 0%{transform:scale(.35) translateX(0);opacity:.32} 100%{transform:scale(1.2) translateX(-9px);opacity:0} }

    /* — eshik — */
    @keyframes _door  { from{transform:perspective(260px) rotateY(0)} to{transform:perspective(260px) rotateY(-82deg)} }
    @keyframes _shut  { from{transform:perspective(260px) rotateY(-82deg)} to{transform:perspective(260px) rotateY(0)} }
    @keyframes _spill { 0%{opacity:0} 18%{opacity:1} 84%{opacity:1} 100%{opacity:0} }
    @keyframes _beam  { 0%{opacity:0;transform:scaleX(.2)} 22%{opacity:.75;transform:scaleX(1)} 84%{opacity:.75} 100%{opacity:0;transform:scaleX(.2)} }

    @keyframes _shake { 0%,100%{transform:translateX(0)} 18%{transform:translateX(-9px)} 38%{transform:translateX(8px)} 58%{transform:translateX(-5px)} 78%{transform:translateX(3px)} }
    @keyframes _pop   { from{transform:scale(.4);opacity:0} to{transform:scale(1);opacity:1} }

    /* turgan holat */
    .stand      { animation:_sway 3.4s ease-in-out infinite }
    .stand .bd  { animation:_breathe 3.4s ease-in-out infinite }
    .stand .aA  { animation:_idleArm 3.4s ease-in-out infinite }
    .stand .aB  { animation:_idleArm 3.4s ease-in-out infinite reverse }

    /* cho'kkalash */
    .crouch .bd { animation:_crouch .22s cubic-bezier(.3,0,.3,1) }

    /* yugurish */
    .run        { animation:_travel .92s cubic-bezier(.32,.02,.7,1) forwards }
    .run .bd    { animation:_bob .46s linear infinite }
    .run .torso { animation:_lean .46s ease-in-out infinite; transform:rotate(7deg) }
    .run .tA    { animation:_thighA .46s linear infinite }
    .run .tB    { animation:_thighB .46s linear infinite }
    .run .sA    { animation:_shinA .46s linear infinite }
    .run .sB    { animation:_shinB .46s linear infinite }
    .run .aA    { animation:_armA .46s linear infinite }
    .run .aB    { animation:_armB .46s linear infinite }
    .run .shd   { animation:_shadow .46s linear infinite }

    .kick   { animation:_kick .45s ease-out forwards }
    .dOpen  { animation:_door .3s cubic-bezier(.3,0,.2,1) forwards }
    .dShut  { animation:_shut .26s cubic-bezier(.4,0,.2,1) forwards }
    .spill  { animation:_spill 1.35s ease-in-out forwards }
    .beam   { animation:_beam 1.35s ease-in-out forwards }
    .shake  { animation:_shake .45s ease-in-out }
    .pop    { animation:_pop .32s cubic-bezier(.2,1.4,.4,1) both }

    /* ═══ KOD KATAKLARI ═══ */
    @keyframes _digit { from{opacity:0;transform:translateY(-8px) scale(.7)} 60%{opacity:1;transform:translateY(1px) scale(1.06)} to{opacity:1;transform:none} }
    @keyframes _caret { 0%,45%{opacity:1} 55%,100%{opacity:.15} }
    .digit { animation:_digit .24s cubic-bezier(.2,1.3,.4,1) both }
    .caret { animation:_caret 1.05s steps(1,end) infinite }

    /* ═══ BUYURTMA ═══ */
    @keyframes _scan  { 0%{transform:translateX(-100%)} 100%{transform:translateX(300%)} }
    @keyframes _ring  { 0%{transform:scale(1);opacity:.55} 100%{transform:scale(2.3);opacity:0} }
    @keyframes _tick  { 0%,100%{opacity:1} 50%{opacity:.35} }
    @keyframes _flow  { to{stroke-dashoffset:-14} }
    @keyframes _burst { 0%{transform:scale(.2) rotate(0);opacity:1} 100%{transform:scale(1.9) rotate(70deg);opacity:0} }
    @keyframes _countUp{ from{transform:translateY(6px);opacity:0} to{transform:none;opacity:1} }
    .scan  { animation:_scan 2.4s cubic-bezier(.4,0,.6,1) infinite }
    .ping  { animation:_ring 1.6s cubic-bezier(.2,0,.4,1) infinite }
    .tick  { animation:_tick 1.1s ease-in-out infinite }
    .flow  { animation:_flow .7s linear infinite }
    .burst { animation:_burst .7s cubic-bezier(.2,0,.4,1) forwards }
    .cUp   { animation:_countUp .3s cubic-bezier(.2,0,0,1) both }

    /* ═══ PIN QULF ═══ */
    @keyframes _pinIn  { from{opacity:0;transform:scale(.5)} 65%{transform:scale(1.14)} to{opacity:1;transform:scale(1)} }
    @keyframes _pinErr { 0%,100%{transform:translateX(0)} 15%{transform:translateX(-10px)} 32%{transform:translateX(9px)} 50%{transform:translateX(-6px)} 68%{transform:translateX(4px)} 84%{transform:translateX(-2px)} }
    @keyframes _spark  { from{transform:translate(0,0) scale(1);opacity:.9} to{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0} }
    @keyframes _halo   { from{transform:scale(.5);opacity:.5} to{transform:scale(2.4);opacity:0} }
    @keyframes _seal   { from{opacity:0;transform:scale(.3) rotate(-25deg)} 60%{transform:scale(1.12) rotate(4deg)} to{opacity:1;transform:scale(1) rotate(0)} }
    @keyframes _draw   { from{stroke-dashoffset:26} to{stroke-dashoffset:0} }
    .pinIn { animation:_pinIn .22s cubic-bezier(.2,1.4,.4,1) both }
    .pinErr{ animation:_pinErr .5s cubic-bezier(.36,.07,.19,.97) }
    .spark { animation:_spark .72s cubic-bezier(.2,.7,.3,1) forwards }
    .halo  { animation:_halo .8s cubic-bezier(.2,.7,.3,1) forwards }
    .seal  { animation:_seal .42s cubic-bezier(.2,1.35,.4,1) both }
    .draw  { stroke-dasharray:26; animation:_draw .3s cubic-bezier(.4,0,.2,1) .12s both }
    @keyframes _grow { from{transform:scaleY(.15);opacity:.4} to{transform:none;opacity:1} }
    .bar   { animation:_grow .45s cubic-bezier(.2,.9,.3,1) both; transform-origin:bottom }

    /* ═══ KARTA QO'NISHI ═══ */
    @keyframes _land {
      0%   { opacity:0; transform:perspective(760px) translate3d(0,-96px,220px) rotateX(52deg) rotateZ(-7deg) scale(1.08) }
      40%  { opacity:1 }
      68%  { transform:perspective(760px) translate3d(0,7px,0) rotateX(-5deg) rotateZ(1.2deg) scale(1) }
      84%  { transform:perspective(760px) translate3d(0,-2px,0) rotateX(1.5deg) rotateZ(-.4deg) }
      100% { opacity:1; transform:none }
    }
    @keyframes _sheen { 0%{transform:translateX(-130%) skewX(-18deg)} 100%{transform:translateX(230%) skewX(-18deg)} }
    .land  { animation:_land .78s cubic-bezier(.22,.7,.28,1) both }
    .sheen { animation:_sheen .8s cubic-bezier(.3,0,.2,1) .3s both }

    /* ═══ PASTGA TORTIB YANGILASH ═══ */
    @keyframes _arcSpin  { to{transform:rotate(360deg)} }
    @keyframes _ringOut  { from{transform:scale(.55);opacity:.5} to{transform:scale(2.4);opacity:0} }
    @keyframes _starPop  { 0%{transform:scale(.35) rotate(-50deg);opacity:0} 55%{transform:scale(1.2) rotate(10deg);opacity:1} 100%{transform:scale(1) rotate(0);opacity:1} }
    @keyframes _breath   { 0%,100%{transform:scale(1);opacity:.85} 50%{transform:scale(1.14);opacity:1} }
    @keyframes _ckDraw   { from{stroke-dashoffset:24} to{stroke-dashoffset:0} }
    @keyframes _sweep    { 0%{transform:translateX(-120%);opacity:0} 22%{opacity:1} 100%{transform:translateX(220%);opacity:0} }
    .arcSpin { animation:_arcSpin .9s linear infinite }
    .ringOut { animation:_ringOut .8s cubic-bezier(.2,.7,.3,1) forwards }
    .starPop { animation:_starPop .42s cubic-bezier(.2,1.35,.4,1) both }
    .breath  { animation:_breath 1.15s ease-in-out infinite }
    .ckDraw  { stroke-dasharray:24; animation:_ckDraw .3s cubic-bezier(.4,0,.2,1) both }
    .sweep   { animation:_sweep 1.1s cubic-bezier(.4,0,.3,1) infinite }

    /* ═══ TOAST ═══ */
    @keyframes _toastIn  { from{opacity:0;transform:translateY(-22px) scale(.94)} to{opacity:1;transform:none} }
    @keyframes _toastOut { from{opacity:1;transform:none} to{opacity:0;transform:translateY(-16px) scale(.96)} }
    @keyframes _tBar     { from{transform:scaleX(1)} to{transform:scaleX(0)} }
    .toastIn  { animation:_toastIn .34s cubic-bezier(.18,1.2,.34,1) both }
    .toastOut { animation:_toastOut .26s cubic-bezier(.4,0,.7,.4) both }
    .tBar     { transform-origin:left center; animation:_tBar linear forwards }

    /* ═══ CHAPGA SURISH ═══ */
    .swipeWrap { position:relative; overflow:hidden; border-radius:13px; }
    .swipeRow  { position:relative; z-index:2; will-change:transform; }
    @keyframes _revealPulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.16)} }
    .revealPulse { animation:_revealPulse .5s ease-in-out infinite }

    /* ═══ QAYTARISH PANELI ═══ */
    @keyframes _undoIn  { from{opacity:0;transform:translateY(26px) scale(.94)} to{opacity:1;transform:none} }
    @keyframes _undoOut { from{opacity:1;transform:none} to{opacity:0;transform:translateY(16px) scale(.96)} }
    .undoIn  { animation:_undoIn .38s cubic-bezier(.18,1.15,.32,1) both }
    .undoOut { animation:_undoOut .24s cubic-bezier(.4,0,.7,.4) both }

    /* ═══ SAHIFA ALMASHINUVI ═══ */
    @keyframes _slideL { from{opacity:0;transform:translateX(28px)}  to{opacity:1;transform:none} }
    @keyframes _slideR { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:none} }
    .slideL { animation:_slideL .34s cubic-bezier(.22,.9,.28,1) both }
    .slideR { animation:_slideR .34s cubic-bezier(.22,.9,.28,1) both }

    /* ═══ SKELET YALTIRASHI ═══ */
    @keyframes _shine { 0%{transform:translateX(-120%)} 100%{transform:translateX(220%)} }
    .shine { animation:_shine 1.25s cubic-bezier(.4,0,.3,1) infinite }
    @keyframes _iconIn { from{opacity:0;transform:scale(.82)} to{opacity:1;transform:none} }
    .iconIn { animation:_iconIn .3s cubic-bezier(.2,1.2,.4,1) both }

    /* ═══ LIMIT MUHRI ═══ */
    @keyframes _stamp {
      0%   { opacity:0; transform:rotate(-26deg) scale(2.6); filter:blur(3px) }
      55%  { opacity:1; transform:rotate(-13deg) scale(.94); filter:blur(0) }
      70%  { transform:rotate(-13deg) scale(1.05) }
      82%  { transform:rotate(-12deg) scale(.98) }
      100% { opacity:1; transform:rotate(-13deg) scale(1) }
    }
    @keyframes _jolt { 0%,100%{transform:translateX(0)} 22%{transform:translateX(-4px)} 46%{transform:translateX(3px)} 70%{transform:translateX(-2px)} }
    @keyframes _dim  { from{filter:grayscale(0) opacity(1)} to{filter:grayscale(.75) opacity(.62)} }
    .stamp { animation:_stamp .52s cubic-bezier(.2,.9,.25,1) both }
    .jolt  { animation:_jolt .34s cubic-bezier(.36,.07,.19,.97) .34s }
    .dim   { animation:_dim .5s ease-out .4s both }
    @keyframes _pipIn { from{transform:scaleX(0)} to{transform:scaleX(1)} }
    .pip { transform-origin:left center; animation:_pipIn .34s cubic-bezier(.2,.9,.3,1) both }

    /* ═══ BO'SH EKRAN ═══ */
    @keyframes _sketch { from{stroke-dashoffset:var(--len)} to{stroke-dashoffset:0} }
    @keyframes _driftY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
    @keyframes _fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:none} }
    @keyframes _popIn  { from{opacity:0;transform:scale(.7)} 60%{transform:scale(1.08)} to{opacity:1;transform:scale(1)} }
    .sketch { stroke-dasharray:var(--len); animation:_sketch .9s cubic-bezier(.35,0,.2,1) both }
    .drift  { animation:_driftY 3.4s ease-in-out infinite }
    .eUp    { animation:_fadeUp .42s cubic-bezier(.2,.9,.3,1) both }
    .ePop   { animation:_popIn .4s cubic-bezier(.2,1.3,.4,1) both }

    /* ═══ RAQAM SANASHI ═══ */
    @keyframes _numIn { from{opacity:0;transform:translateY(7px)} to{opacity:1;transform:none} }
    .numIn { animation:_numIn .3s cubic-bezier(.2,.9,.3,1) both }

    /* ═══ MODAL TUGMADAN O'SISHI ═══ */
    @keyframes _grow {
      from { opacity:0; transform:translate(var(--gx), var(--gy)) scale(var(--gs)); }
      to   { opacity:1; transform:translate(0,0) scale(1); }
    }
    .grow { animation:_grow .42s cubic-bezier(.22,1.02,.3,1) both; transform-origin:center center; }

    /* ═══ SOZLAMALAR ═══ */
    @keyframes _rowIn { from{opacity:0;transform:translateY(9px)} to{opacity:1;transform:none} }
    .rowIn { animation:_rowIn .34s cubic-bezier(.2,.9,.3,1) both }
    @keyframes _knob { 0%{transform:scaleX(1)} 45%{transform:scaleX(1.22)} 100%{transform:scaleX(1)} }
    .knob { animation:_knob .28s cubic-bezier(.3,.9,.3,1) }
    @keyframes _fill { from{transform:scaleX(0)} to{transform:scaleX(1)} }
    .fill { transform-origin:left center; animation:_fill 1.4s linear forwards }
    @keyframes _danger { 0%,100%{box-shadow:0 0 0 0 rgba(255,69,58,0)} 50%{box-shadow:0 0 0 5px rgba(255,69,58,.16)} }
    .danger { animation:_danger 1.3s ease-in-out infinite }

    /* ═══ PIN SAHNASI ═══ */
    @keyframes _dotIn   { 0%{transform:scale(0);opacity:0} 55%{transform:scale(1.35)} 100%{transform:scale(1);opacity:1} }
    @keyframes _dotOut  { from{transform:scale(1);opacity:1} to{transform:scale(0);opacity:0} }
    @keyframes _shakeX  { 0%,100%{transform:translateX(0)} 12%{transform:translateX(-13px)} 28%{transform:translateX(11px)} 44%{transform:translateX(-8px)} 62%{transform:translateX(6px)} 80%{transform:translateX(-3px)} }
    @keyframes _lockPulse{ 0%,100%{transform:scale(1);opacity:.9} 50%{transform:scale(1.06);opacity:1} }
    @keyframes _sealPop { 0%{transform:scale(.2);opacity:0} 55%{transform:scale(1.16);opacity:1} 100%{transform:scale(1);opacity:1} }
    @keyframes _ringOut2{ from{transform:scale(.4);opacity:.6} to{transform:scale(2.8);opacity:0} }
    @keyframes _ckLine  { from{stroke-dashoffset:26} to{stroke-dashoffset:0} }
    @keyframes _iris    { from{transform:scale(1);opacity:1} to{transform:scale(2.2);opacity:0} }
    @keyframes _wake    { from{transform:scale(.94);opacity:0} 99%{transform:scale(1)} to{transform:none;opacity:1} }
    @keyframes _sparkO  { from{transform:translate(0,0) scale(1);opacity:.95} to{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0} }
    @keyframes _brandIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:none} }

    .dotIn   { animation:_dotIn .26s cubic-bezier(.2,1.5,.4,1) both }
    .dotOut  { animation:_dotOut .18s cubic-bezier(.5,0,.8,.4) both }
    .shakeX  { animation:_shakeX .52s cubic-bezier(.36,.07,.19,.97) }
    .lockPulse{ animation:_lockPulse 2.6s ease-in-out infinite }
    .sealPop { animation:_sealPop .4s cubic-bezier(.2,1.35,.4,1) both }
    .ringOut2{ animation:_ringOut2 .85s cubic-bezier(.2,.7,.3,1) forwards }
    .ckLine  { stroke-dasharray:26; animation:_ckLine .3s cubic-bezier(.4,0,.2,1) .1s both }
    .iris    { animation:_iris .58s cubic-bezier(.5,0,.75,0) forwards }
    .wake    { animation:_wake .5s cubic-bezier(.2,.9,.3,1) both }
    .sparkO  { animation:_sparkO .8s cubic-bezier(.2,.7,.3,1) forwards }
    .brandIn { animation:_brandIn .5s cubic-bezier(.2,.9,.3,1) both }

    /* ═══ TAKLIF KODI ═══ */
    @keyframes _codeIn  { from{opacity:0;transform:translateY(-10px) scale(.96)} to{opacity:1;transform:none} }
    @keyframes _charIn  { from{opacity:0;transform:translateY(-6px) scale(.7)} to{opacity:1;transform:none} }
    @keyframes _scanLine{ 0%{transform:translateY(-100%)} 100%{transform:translateY(400%)} }
    @keyframes _usedX   { from{opacity:0;transform:scaleX(0)} to{opacity:1;transform:scaleX(1)} }
    .codeIn  { animation:_codeIn .42s cubic-bezier(.2,1.05,.3,1) both }
    .charIn  { animation:_charIn .3s cubic-bezier(.2,1.3,.4,1) both }
    .scanLine{ animation:_scanLine 2.2s cubic-bezier(.4,0,.6,1) infinite }
    .usedX   { transform-origin:left center; animation:_usedX .34s cubic-bezier(.3,.9,.3,1) both }

    /* ═══ STATISTIKA GRAFIGI ═══ */
    @keyframes _draw2  { from{stroke-dashoffset:1} to{stroke-dashoffset:0} }
    @keyframes _rise   { from{transform:scaleY(0);opacity:0} to{transform:scaleY(1);opacity:1} }
    @keyframes _dotPop { from{transform:scale(0);opacity:0} 60%{transform:scale(1.45)} to{transform:scale(1);opacity:1} }
    @keyframes _gridIn { from{opacity:0;transform:scaleX(.7)} to{opacity:1;transform:scaleX(1)} }
    @keyframes _heroIn { from{opacity:0;transform:translateY(14px) scale(.94)} to{opacity:1;transform:none} }
    @keyframes _barGrow{ from{transform:scaleX(0)} to{transform:scaleX(1)} }
    @keyframes _glowPulse{ 0%,100%{opacity:.28} 50%{opacity:.6} }
    .draw2   { stroke-dasharray:1; stroke-dashoffset:1; animation:_draw2 1.15s cubic-bezier(.32,.02,.2,1) both }
    .rise    { transform-origin:bottom; animation:_rise .8s cubic-bezier(.24,.9,.3,1) both }
    .dotPop  { animation:_dotPop .34s cubic-bezier(.2,1.4,.4,1) both }
    .gridIn  { transform-origin:left center; animation:_gridIn .5s cubic-bezier(.2,.9,.3,1) both }
    .heroIn  { animation:_heroIn .5s cubic-bezier(.2,.95,.3,1) both }
    .barGrow { transform-origin:left center; animation:_barGrow .7s cubic-bezier(.22,.9,.28,1) both }
    .glowPulse{ animation:_glowPulse 3s ease-in-out infinite }

    /* ═══ PARASHYUT YUKLANISH ═══ */
    @keyframes _chuteIn   { from{opacity:0;transform:translateY(-14px) scale(.7)} to{opacity:1;transform:none} }
    @keyframes _chuteSway { 0%,100%{transform:rotate(-2.5deg)} 50%{transform:rotate(2.5deg)} }
    @keyframes _cordPull  { from{stroke-dashoffset:1} to{stroke-dashoffset:0} }
    @keyframes _dlBounce  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(3px)} }
    @keyframes _landPop   { 0%{transform:scale(1)} 35%{transform:scale(.88,1.1)} 60%{transform:scale(1.05,.94)} 100%{transform:scale(1)} }
    @keyframes _dustOut   { from{transform:scale(.3) translateY(0);opacity:.7} to{transform:scale(1.6) translateY(-4px);opacity:0} }
    @keyframes _checkPop  { from{opacity:0;transform:scale(.5)} 60%{transform:scale(1.15)} to{opacity:1;transform:scale(1)} }
    @keyframes _checkLine { from{stroke-dashoffset:22} to{stroke-dashoffset:0} }
    .chuteIn   { animation:_chuteIn .4s cubic-bezier(.2,1.1,.3,1) both }
    .chuteSway { animation:_chuteSway 1.8s ease-in-out infinite }
    .cordPull  { stroke-dasharray:1; animation:_cordPull .3s linear both }
    .dlBounce  { animation:_dlBounce 1.1s ease-in-out infinite }
    .landPop   { animation:_landPop .5s cubic-bezier(.3,0,.2,1) both }
    .dustOut   { animation:_dustOut .5s ease-out forwards }
    .checkPop  { animation:_checkPop .38s cubic-bezier(.2,1.3,.4,1) both }
    .checkLine { stroke-dasharray:22; animation:_checkLine .3s cubic-bezier(.4,0,.2,1) .1s both }

    /* ═══ TARMOQ HOLATI ═══ */
    @keyframes _bannerIn  { from{opacity:0;transform:translateY(-100%)} to{opacity:1;transform:none} }
    @keyframes _bannerOut { from{opacity:1;transform:none} to{opacity:0;transform:translateY(-100%)} }
    @keyframes _dotBlink  { 0%,100%{opacity:1} 50%{opacity:.3} }
    @keyframes _skelShine { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
    .bannerIn  { animation:_bannerIn .32s cubic-bezier(.2,.9,.3,1) both }
    .bannerOut { animation:_bannerOut .26s cubic-bezier(.4,0,.7,.4) both }
    .dotBlink  { animation:_dotBlink 1.1s ease-in-out infinite }
    .skelShine { animation:_skelShine 1.3s cubic-bezier(.4,0,.3,1) infinite }

    /* ═══ TAKLIF KODI ═══ */
    @keyframes _codeIn  { from{opacity:0;transform:translateY(-6px) scale(.9)} to{opacity:1;transform:none} }
    @keyframes _scanLine{ 0%{transform:translateY(-100%)} 100%{transform:translateY(320%)} }
    @keyframes _joinIn  { from{opacity:0;transform:translateY(14px) scale(.96)} to{opacity:1;transform:none} }
    @keyframes _tick2   { from{stroke-dashoffset:26} to{stroke-dashoffset:0} }
    @keyframes _bubble  { 0%{transform:translateY(0) scale(1);opacity:.5} 100%{transform:translateY(-34px) scale(.3);opacity:0} }
    .codeIn  { animation:_codeIn .28s cubic-bezier(.2,1.3,.4,1) both }
    .scanLine{ animation:_scanLine 2.2s cubic-bezier(.4,0,.6,1) infinite }
    .joinIn  { animation:_joinIn .42s cubic-bezier(.2,.95,.3,1) both }
    .tick2   { stroke-dasharray:26; animation:_tick2 .34s cubic-bezier(.4,0,.2,1) both }
    .bubble  { animation:_bubble 1.6s ease-out infinite }

    /* ═══ TAKLIF KODI ═══ */
    @keyframes _codeIn  { from{opacity:0;transform:translateY(10px) scale(.96)} to{opacity:1;transform:none} }
    @keyframes _scanLine{ 0%{transform:translateY(-120%)} 100%{transform:translateY(320%)} }
    @keyframes _charIn  { from{opacity:0;transform:translateY(-9px) scale(.7)} to{opacity:1;transform:none} }
    @keyframes _joinPop { 0%{transform:scale(.3);opacity:0} 55%{transform:scale(1.15)} 100%{transform:scale(1);opacity:1} }
    .codeIn   { animation:_codeIn .4s cubic-bezier(.2,1.05,.3,1) both }
    .scanLine { animation:_scanLine 2.2s cubic-bezier(.4,0,.6,1) infinite }
    .charIn   { animation:_charIn .24s cubic-bezier(.2,1.4,.4,1) both }
    .joinPop  { animation:_joinPop .42s cubic-bezier(.2,1.3,.4,1) both }

    /* ═══ TAKLIF KODI ═══ */
    @keyframes _chIn   { from{opacity:0;transform:translateY(-9px) scale(.8)} to{opacity:1;transform:none} }
    @keyframes _codeGl { 0%,100%{box-shadow:0 0 0 0 transparent} 50%{box-shadow:0 0 22px -4px currentColor} }
    @keyframes _stepIn { from{opacity:0;transform:translateX(26px)} to{opacity:1;transform:none} }
    @keyframes _stepOut{ from{opacity:1;transform:none} to{opacity:0;transform:translateX(-26px)} }
    @keyframes _tick2  { from{transform:scale(.4);opacity:0} 60%{transform:scale(1.14)} to{transform:scale(1);opacity:1} }
    .chIn   { animation:_chIn .3s cubic-bezier(.2,1.3,.4,1) both }
    .codeGl { animation:_codeGl 2.4s ease-in-out infinite }
    .stepIn { animation:_stepIn .36s cubic-bezier(.2,.9,.3,1) both }
    .tick2  { animation:_tick2 .38s cubic-bezier(.2,1.35,.4,1) both }

    /* ═══ PREMIUM BAYRAMI ═══ */
    @keyframes _conf {
      0%   { transform:translate3d(0,0,0) rotate(0deg) scale(1); opacity:0 }
      8%   { opacity:1 }
      100% { transform:translate3d(var(--cx), var(--cy), 0) rotate(var(--cr)) scale(var(--cs)); opacity:0 }
    }
    @keyframes _burstRing { from{transform:scale(.3);opacity:.75} to{transform:scale(3.4);opacity:0} }
    @keyframes _starPop2 {
      0%   { transform:scale(0) rotate(-140deg); opacity:0 }
      45%  { transform:scale(1.35) rotate(12deg); opacity:1 }
      70%  { transform:scale(.92) rotate(-4deg) }
      100% { transform:scale(1) rotate(0); opacity:1 }
    }
    @keyframes _glowUp { 0%{opacity:0} 30%{opacity:1} 100%{opacity:0} }
    @keyframes _rise2  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:none} }
    .conf      { animation:_conf var(--cd) cubic-bezier(.15,.6,.35,1) forwards }
    .burstRing { animation:_burstRing .95s cubic-bezier(.2,.7,.3,1) forwards }
    .starPop2  { animation:_starPop2 .62s cubic-bezier(.2,1.2,.35,1) both }
    .glowUp    { animation:_glowUp 1.5s ease-out forwards }
    .rise2     { animation:_rise2 .45s cubic-bezier(.2,.9,.3,1) both }

    /* harakatlarni kamaytirish */
    .calm *, .calm *::before, .calm *::after {
      animation-duration:.01ms !important; animation-iteration-count:1 !important;
      transition-duration:.06s !important;
    }

    /* ═══ KARTANI AG'DARISH ═══ */
    .flipStage { perspective:1200px; }
    .flipInner { display:grid; transform-style:preserve-3d; transition:transform .6s cubic-bezier(.3,.78,.24,1); }
    .flipFace  { grid-area:1 / 1; backface-visibility:hidden; -webkit-backface-visibility:hidden; min-width:0; }
    @keyframes _stagger { from{opacity:0;transform:translateY(9px)} to{opacity:1;transform:none} }
    .stg > * { animation:_stagger .34s cubic-bezier(.2,0,0,1) both }
    .stg > *:nth-child(1){animation-delay:.02s} .stg > *:nth-child(2){animation-delay:.06s}
    .stg > *:nth-child(3){animation-delay:.1s}  .stg > *:nth-child(4){animation-delay:.14s}
    .stg > *:nth-child(5){animation-delay:.18s} .stg > *:nth-child(6){animation-delay:.22s}
    .ho{transition:all .18s cubic-bezier(.2,0,0,1);cursor:pointer;}
    .ho:hover{background:${e.s3}!important;border-color:${e.b2}!important;}
    ::-webkit-scrollbar{width:2px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:${e.b2};border-radius:1px}
    ::selection{background:${e.accSub};}
  `
        })
    }
    , ne = (e, t = .06, n = 32) => e.id === "light" ? {
        background: `rgba(255,255,255,${Math.min(1, .72 + t * 3)})`,
        backdropFilter: `blur(${n}px) saturate(1.4)`,
        WebkitBackdropFilter: `blur(${n}px) saturate(1.4)`,
        border: `1px solid ${e.b1}`,
        boxShadow: "0 1px 2px rgba(16,19,26,0.04), 0 6px 20px rgba(16,19,26,0.06)"
    } : {
        background: e.id === "stitch" ? `rgba(100,160,255,${t * .6})` : `rgba(255,255,255,${t})`,
        backdropFilter: `blur(${n}px) saturate(1.7)`,
        WebkitBackdropFilter: `blur(${n}px) saturate(1.7)`,
        border: `1px solid ${e.b1}`,
        boxShadow: `inset 0 1px 0 ${e.b2}, 0 4px 20px rgba(0,0,0,0.4)`
    }
    , Z = ({ children: e, onClick: t, v: n = "primary", sz: r = "md", full: o, disabled: s, style: l = {} }) => {
        const a = D()
            , [c, u] = w.useState(!1)
            , h = {
                xs: {
                    padding: "5px 10px",
                    fontSize: 11,
                    borderRadius: 7,
                    gap: 4
                },
                sm: {
                    padding: "7px 13px",
                    fontSize: 12,
                    borderRadius: 9,
                    gap: 5
                },
                md: {
                    padding: "9px 17px",
                    fontSize: 13,
                    borderRadius: 10,
                    gap: 6
                },
                lg: {
                    padding: "12px 22px",
                    fontSize: 14,
                    borderRadius: 11,
                    gap: 6
                }
            }
            , g = {
                primary: {
                    background: c ? a.acc + "dd" : a.acc,
                    color: a.accTxt,
                    border: `1px solid ${a.accBd}`,
                    boxShadow: c ? `0 4px 20px ${a.accSub}` : "none"
                },
                secondary: {
                    background: c ? a.s3 : a.s2,
                    color: a.t1,
                    border: `1px solid ${a.b1}`
                },
                ghost: {
                    background: c ? a.s2 : "transparent",
                    color: c ? a.t1 : a.t2,
                    border: `1px solid ${c ? a.b2 : a.b1}`
                },
                danger: {
                    background: c ? "rgba(255,69,58,0.18)" : "rgba(255,69,58,0.1)",
                    color: a.err,
                    border: "1px solid rgba(255,69,58,0.2)"
                },
                outline: {
                    background: "transparent",
                    color: a.t1,
                    border: `1px solid ${c ? a.b3 : a.b2}`
                }
            };
        return i.jsx("button", {
            onClick: s ? void 0 : f => {
                W.tap(),
                    t == null || t(f)
            }
            ,
            onMouseEnter: () => u(!0),
            onMouseLeave: () => u(!1),
            style: {
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "inherit",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                border: "none",
                cursor: s ? "not-allowed" : "pointer",
                transition: "all .17s cubic-bezier(.2,0,0,1)",
                width: o ? "100%" : void 0,
                opacity: s ? .35 : 1,
                ...h[r],
                ...g[n],
                ...l
            },
            children: e
        })
    }
    , Yt = ({ children: e, v: t = "default" }) => {
        const n = D()
            , r = {
                default: {
                    bg: n.s2,
                    color: n.t2,
                    bd: n.b1
                },
                ok: {
                    bg: "rgba(52,199,89,0.12)",
                    color: n.ok,
                    bd: "rgba(52,199,89,0.22)"
                },
                warn: {
                    bg: "rgba(255,159,10,0.12)",
                    color: n.warn,
                    bd: "rgba(255,159,10,0.22)"
                },
                err: {
                    bg: "rgba(255,69,58,0.12)",
                    color: n.err,
                    bd: "rgba(255,69,58,0.22)"
                },
                acc: {
                    bg: n.accSub,
                    color: n.acc,
                    bd: n.accBd
                }
            }
            , o = r[t] || r.default;
        return i.jsx("span", {
            style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                background: o.bg,
                color: o.color,
                border: `1px solid ${o.bd}`,
                borderRadius: 999,
                padding: "3px 9px",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                whiteSpace: "nowrap"
            },
            children: e
        })
    }
    , dt = ({ children: e }) => {
        const t = D();
        return i.jsx("p", {
            style: {
                fontSize: 10,
                fontWeight: 600,
                color: t.t3,
                letterSpacing: "0.08em",
                marginBottom: 7,
                textTransform: "uppercase"
            },
            children: e
        })
    }
    , Ot = ({ msg: e }) => {
        const t = D();
        return e ? i.jsxs("div", {
            style: {
                display: "flex",
                alignItems: "center",
                gap: 5,
                color: t.err,
                fontSize: 12
            },
            children: [i.jsx(M.Warn, {
                s: 12,
                c: t.err
            }), e]
        }) : null
    }
    , Za = () => {
        const e = D();
        return i.jsx("div", {
            style: {
                height: 1,
                background: `linear-gradient(90deg,transparent,${e.b1} 20%,${e.b1} 80%,transparent)`,
                margin: "24px 0"
            }
        })
    }
    , Ja = ({ label: e, icon: t, sub: n }) => {
        const r = D();
        return i.jsxs("div", {
            style: {
                display: "flex",
                alignItems: "flex-start",
                gap: 11,
                marginBottom: 14
            },
            children: [i.jsx("div", {
                style: {
                    width: 32,
                    height: 32,
                    borderRadius: 10,
                    background: r.s2,
                    border: `1px solid ${r.b1}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 1
                },
                children: t
            }), i.jsxs("div", {
                children: [i.jsx("p", {
                    style: {
                        fontWeight: 700,
                        fontSize: 15,
                        letterSpacing: "-0.02em"
                    },
                    children: e
                }), n && i.jsx("p", {
                    style: {
                        fontSize: 12,
                        color: r.t3,
                        marginTop: 2
                    },
                    children: n
                })]
            })]
        })
    }
    , be = ({ label: e, value: t, color: n }) => {
        const r = D();
        return i.jsxs("div", {
            style: {
                ...ne(r, .04),
                borderRadius: 13,
                padding: "13px 15px",
                overflow: "hidden",
                position: "relative"
            },
            children: [i.jsx("div", {
                style: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background: `linear-gradient(90deg,transparent,${r.b2},transparent)`
                }
            }), i.jsx("p", {
                style: {
                    fontSize: 10,
                    fontWeight: 600,
                    color: r.t3,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    marginBottom: 6
                },
                children: e
            }), i.jsx("p", {
                style: {
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: n || r.t1
                },
                children: /^\d+\/\d+$/.test(String(t)) ? i.jsxs(i.Fragment, {
                    children: [i.jsx(Qn, {
                        value: String(t).split("/")[0]
                    }), i.jsxs("span", {
                        style: {
                            opacity: .42
                        },
                        children: ["/", String(t).split("/")[1]]
                    })]
                }) : i.jsx(Qn, {
                    value: t
                })
            })]
        })
    }
    ;
let jr = null;
const $t = e => {
    try {
        const t = e.currentTarget.getBoundingClientRect();
        jr = {
            x: t.left + t.width / 2,
            y: t.top + t.height / 2,
            w: t.width,
            h: t.height
        }
    } catch {
        jr = null
    }
}
    , eh = () => {
        if (!jr)
            return {
                "--gx": "0px",
                "--gy": "14px",
                "--gs": ".93"
            };
        const e = window.innerWidth / 2
            , t = window.innerHeight / 2;
        return {
            "--gx": `${jr.x - e}px`,
            "--gy": `${jr.y - t}px`,
            "--gs": "0.16"
        }
    }
    , Yr = ({ children: e, onClose: t }) => {
        const n = D();
        return i.jsx("div", {
            className: "f",
            onClick: t,
            style: {
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                background: n.id === "light" ? "rgba(30,34,44,0.4)" : "rgba(0,0,0,0.72)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16
            },
            children: i.jsx("div", {
                className: "grow",
                onClick: r => r.stopPropagation(),
                style: {
                    ...ne(n, .07, 48),
                    borderRadius: 20,
                    width: "100%",
                    maxWidth: 380,
                    boxShadow: "0 32px 80px rgba(0,0,0,0.8)",
                    ...eh()
                },
                children: e
            })
        })
    }
    , Wl = ({ title: e, sub: t, onClose: n }) => {
        const r = D();
        return i.jsxs("div", {
            style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "15px 18px",
                borderBottom: `1px solid ${r.b1}`
            },
            children: [i.jsxs("div", {
                children: [i.jsx("p", {
                    style: {
                        fontWeight: 700,
                        fontSize: 14,
                        letterSpacing: "-0.02em"
                    },
                    children: e
                }), t && i.jsx("p", {
                    style: {
                        fontSize: 11,
                        color: r.t3,
                        marginTop: 1
                    },
                    children: t
                })]
            }), i.jsx("button", {
                onClick: n,
                style: {
                    width: 26,
                    height: 26,
                    borderRadius: 7,
                    background: r.s1,
                    border: `1px solid ${r.b1}`,
                    color: r.t3,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                },
                children: i.jsx(M.X, {})
            })]
        })
    }
    , As = "plx-bin"
    , th = e => {
        let t = document.getElementById(As);
        if (t)
            return t;
        t = document.createElement("div"),
            t.id = As,
            t.style.cssText = `
    position:fixed; right:20px; bottom:calc(108px + env(safe-area-inset-bottom,0px));
    width:64px; height:74px; z-index:10500; pointer-events:none;
    filter:drop-shadow(0 8px 20px rgba(0,0,0,.5));
    transform:translateY(220px);
    transition:transform .42s cubic-bezier(.16,.9,.26,1);
  `;
        const n = document.createElement("div");
        n.dataset.lid = "1",
            n.style.cssText = `
    position:absolute; left:3px; top:8px; width:58px; height:10px;
    transform-origin:7px 100%;
    transition:transform .18s cubic-bezier(.3,0,.3,1);
  `,
            n.innerHTML = `
    <span style="position:absolute;inset:0;border-radius:4px;background:${e.s3};border:1px solid ${e.b2}"></span>
    <span style="position:absolute;left:22px;top:-6px;width:16px;height:6px;border-radius:3px;background:${e.s3};border:1px solid ${e.b2}"></span>
  `;
        const r = document.createElement("div");
        return r.dataset.body = "1",
            r.style.cssText = `
    position:absolute; left:8px; top:21px; width:48px; height:50px;
    transform-origin:50% 100%;
    background:${e.s2}; border:1px solid ${e.b2};
    border-radius:4px 4px 11px 11px;
    box-shadow:inset 0 8px 16px rgba(0,0,0,.45);
    overflow:hidden;
  `,
            r.innerHTML = [10, 22, 34].map(o => `<span style="position:absolute;left:${o}px;top:10px;width:2px;height:28px;background:${e.b2};border-radius:1px"></span>`).join(""),
            t.append(n, r),
            document.body.appendChild(t),
            t
    }
    ;
let Uo = null;
const jd = e => {
    const t = () => {
        const l = th(e);
        clearTimeout(Uo),
            l.offsetHeight,
            requestAnimationFrame(() => {
                l.style.transform = "translateY(0)"
            }
            );
        const a = l.querySelector("[data-lid]");
        return a && setTimeout(() => {
            a.style.transform = "rotate(-52deg) translateY(-3px)"
        }
            , 150),
            l
    }
        , n = (l = 900) => {
            clearTimeout(Uo),
                Uo = setTimeout(() => {
                    const a = document.getElementById(As);
                    a && (a.offsetHeight,
                        requestAnimationFrame(() => {
                            a.style.transform = "translateY(220px)"
                        }
                        ))
                }
                    , l)
        }
        , r = l => {
            const a = l.querySelector("[data-lid]")
                , c = l.querySelector("[data-body]");
            a && (a.style.transition = "transform .16s cubic-bezier(.3,0,.3,1)",
                a.style.transform = "rotate(7deg)",
                setTimeout(() => {
                    a.style.transform = "rotate(-9deg)"
                }
                    , 160),
                setTimeout(() => {
                    a.style.transform = "rotate(0deg)"
                }
                    , 300)),
                c != null && c.animate && c.animate([{
                    transform: "scaleY(1)"
                }, {
                    transform: "scaleY(.84) scaleX(1.08)",
                    offset: .3
                }, {
                    transform: "scaleY(1)"
                }], {
                    duration: 340,
                    easing: "cubic-bezier(.3,0,.3,1)"
                });
            const u = l.getBoundingClientRect()
                , h = document.createElement("div");
            h.style.cssText = `
      position:fixed; left:${u.left + u.width / 2 - 26}px; top:${u.top + 2}px;
      width:52px; height:52px; border-radius:50%;
      border:2px solid ${e.t3}; z-index:9997; pointer-events:none;
    `,
                document.body.appendChild(h),
                h.animate([{
                    transform: "scale(.35)",
                    opacity: .6
                }, {
                    transform: "scale(2.2)",
                    opacity: 0
                }], {
                    duration: 480,
                    easing: "ease-out"
                }).onfinish = () => h.remove()
        }
        , o = (l, a, c = 0) => {
            const u = t();
            setTimeout(() => {
                var g;
                if (!l || typeof l.animate != "function") {
                    r(u),
                        a == null || a(),
                        n();
                    return
                }
                const h = l.getBoundingClientRect();
                l.classList.add("crush"),
                    (g = l.closest("[data-item]") || l.parentElement) == null || g.classList.add("fold"),
                    setTimeout(() => {
                        const f = u.getBoundingClientRect()
                            , x = h.left + h.width / 2
                            , y = h.top + h.height / 2
                            , S = f.left + f.width / 2
                            , b = f.top + 22
                            , p = document.createElement("div");
                        p.style.cssText = `
          position:fixed;left:0;top:0;width:30px;height:30px;z-index:9999;
          margin:-15px 0 0 -15px;pointer-events:none;
          filter:drop-shadow(0 4px 8px rgba(0,0,0,.5));
          transform:translate(${x}px,${y}px);
        `,
                            p.innerHTML = `
          <svg viewBox="0 0 40 40" width="30" height="30">
            <defs>
              <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#fbfbf9"/><stop offset="1" stop-color="#a9a8a3"/>
              </linearGradient>
            </defs>
            <path d="M20 1.6 L31.4 5.2 L38.4 15 L36.2 27.4 L26.8 36.4 L14.6 38 L4.6 31 L1.4 19.4 L6.2 8.4 Z" fill="url(#pg)"/>
            <path d="M20 1.6 L14.8 13.4 L1.4 19.4 L6.2 8.4 Z" fill="#ffffff" opacity=".75"/>
            <path d="M31.4 5.2 L23.6 15.6 L38.4 15 Z" fill="#d8d7d2" opacity=".9"/>
            <path d="M36.2 27.4 L23.6 24.2 L26.8 36.4 Z" fill="#8f8e89" opacity=".85"/>
            <path d="M4.6 31 L15.6 25.4 L14.6 38 Z" fill="#9d9c97" opacity=".8"/>
            <path d="M14.8 13.4 L23.6 15.6 L23.6 24.2 L15.6 25.4 Z" fill="#e6e5e0"/>
            <g stroke="#7e7d78" stroke-width=".8" opacity=".55" fill="none" stroke-linecap="round">
              <path d="M14.8 13.4 L23.6 15.6"/><path d="M23.6 15.6 L23.6 24.2"/>
              <path d="M23.6 24.2 L15.6 25.4"/><path d="M15.6 25.4 L14.8 13.4"/>
              <path d="M20 1.6 L14.8 13.4"/><path d="M38.4 15 L23.6 15.6"/>
              <path d="M4.6 31 L15.6 25.4"/><path d="M36.2 27.4 L23.6 24.2"/>
            </g>
          </svg>
        `,
                            document.body.appendChild(p);
                        const d = x + (S - x) * .52
                            , m = y - 34;
                        p.animate([{
                            transform: `translate(${x}px,${y}px) scale(.55) rotate(0deg)`,
                            opacity: 0
                        }, {
                            transform: `translate(${x}px,${y}px) scale(1) rotate(28deg)`,
                            opacity: 1,
                            offset: .16
                        }, {
                            transform: `translate(${d}px,${m}px) scale(.94) rotate(200deg)`,
                            opacity: 1,
                            offset: .5
                        }, {
                            transform: `translate(${S}px,${b}px) scale(.36) rotate(400deg)`,
                            opacity: .92
                        }], {
                            duration: 620,
                            easing: "cubic-bezier(.34,.02,.62,1)"
                        }).onfinish = () => {
                            p.remove(),
                                r(u),
                                a == null || a(),
                                n()
                        }
                    }
                        , 250)
            }
                , c)
        }
        ;
    return {
        toss: o,
        tossAll: (l, a) => {
            const c = (l || []).filter(Boolean);
            if (!c.length) {
                a == null || a();
                return
            }
            c.forEach((u, h) => o(u, h === c.length - 1 ? a : void 0, h * 130))
        }
    }
}
    , fi = ({ title: e, icon: t, children: n, onClose: r }) => {
        const o = D();
        return i.jsx("div", {
            className: "f",
            onClick: r,
            style: {
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                background: o.id === "light" ? "rgba(30,34,44,0.35)" : "rgba(0,0,0,0.6)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center"
            },
            children: i.jsxs("div", {
                className: "sh",
                onClick: s => s.stopPropagation(),
                style: {
                    width: "100%",
                    maxWidth: 520,
                    background: o.bg2,
                    borderTop: `1px solid ${o.b2}`,
                    borderRadius: "22px 22px 0 0",
                    padding: "10px 16px calc(26px + env(safe-area-inset-bottom,0px))",
                    boxShadow: "0 -20px 60px rgba(0,0,0,0.6)",
                    maxHeight: "78vh",
                    overflowY: "auto"
                },
                children: [i.jsx("div", {
                    style: {
                        width: 38,
                        height: 4,
                        borderRadius: 2,
                        background: o.b2,
                        margin: "0 auto 16px"
                    }
                }), t && i.jsx("div", {
                    style: {
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: o.s2,
                        border: `1px solid ${o.b1}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "4px auto 12px"
                    },
                    children: t
                }), e && i.jsx("p", {
                    style: {
                        textAlign: "center",
                        fontWeight: 700,
                        fontSize: 17,
                        letterSpacing: "-0.02em",
                        marginBottom: 16
                    },
                    children: e
                }), n]
            })
        })
    }
    , vn = ({ icon: e, title: t, sub: n, onClick: r, right: o }) => {
        const s = D()
            , [l, a] = w.useState(!1);
        return i.jsxs("button", {
            onClick: c => {
                W.tap(),
                    r == null || r(c)
            }
            ,
            onMouseEnter: () => a(!0),
            onMouseLeave: () => a(!1),
            style: {
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 13,
                padding: "12px 14px",
                borderRadius: 16,
                cursor: "pointer",
                background: l ? s.s2 : s.s1,
                border: `1px solid ${l ? s.b2 : s.b1}`,
                fontFamily: "inherit",
                textAlign: "left",
                transition: "all .16s cubic-bezier(.2,0,0,1)"
            },
            children: [i.jsx("span", {
                style: {
                    width: 44,
                    height: 44,
                    flexShrink: 0,
                    borderRadius: 13,
                    background: s.s2,
                    border: `1px solid ${s.b1}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                },
                children: e
            }), i.jsxs("span", {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [i.jsx("span", {
                    style: {
                        display: "block",
                        fontSize: 14.5,
                        fontWeight: 600,
                        color: s.t1,
                        letterSpacing: "-0.01em"
                    },
                    children: t
                }), n && i.jsx("span", {
                    style: {
                        display: "block",
                        fontSize: 12.5,
                        color: s.t3,
                        marginTop: 2
                    },
                    children: n
                })]
            }), o || i.jsx(M.Right, {
                s: 15,
                c: s.t3
            })]
        })
    }
    , ec = [{
        id: "uz",
        flag: "🇺🇿",
        label: "O'zbek"
    }, {
        id: "ru",
        flag: "🇷🇺",
        label: "Русский"
    }, {
        id: "en",
        flag: "🇬🇧",
        label: "English"
    }]
    , nh = ({ themeId: e, setThemeId: t }) => {
        var p, d, m, v;
        const n = D()
            , [r, o] = w.useState("main")
            , [s, l] = w.useState(null)
            , [a, c] = w.useState("uz")
            , [u, h] = w.useState(!1)
            , g = typeof window < "u" ? (p = window.Telegram) == null ? void 0 : p.WebApp : null
            , f = (d = g == null ? void 0 : g.initDataUnsafe) == null ? void 0 : d.user
            , x = f ? [f.first_name, f.last_name].filter(Boolean).join(" ") : "Mehmon"
            , y = f != null && f.id ? String(f.id) : "—"
            , S = () => {
                var k;
                f != null && f.id && ((k = navigator.clipboard) == null || k.writeText(y),
                    h(!0),
                    setTimeout(() => h(!1), 1500))
            }
            , b = (m = ec.find(k => k.id === a)) == null ? void 0 : m.label;
        return r === "settings" ? i.jsx(Uh, {
            onBack: () => o("main"),
            themeId: e,
            setThemeId: t
        }) : r === "app" ? i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 18
            },
            children: [i.jsx("button", {
                onClick: () => o("main"),
                "aria-label": "Orqaga",
                style: {
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    cursor: "pointer",
                    alignSelf: "flex-start",
                    background: n.s1,
                    border: `1px solid ${n.b1}`,
                    color: n.t2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                },
                children: i.jsx(M.Left, {})
            }), i.jsx(Mh, {})]
        }) : i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 20,
                maxWidth: 520,
                margin: "0 auto"
            },
            children: [i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 9,
                    paddingTop: 6
                },
                children: [i.jsx("div", {
                    style: {
                        width: 88,
                        height: 88,
                        borderRadius: "50%",
                        overflow: "hidden",
                        background: n.s2,
                        border: `2px solid ${n.b2}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.4)"
                    },
                    children: f != null && f.photo_url ? i.jsx("img", {
                        src: f.photo_url,
                        width: 88,
                        height: 88,
                        alt: "",
                        style: {
                            display: "block",
                            objectFit: "cover"
                        }
                    }) : i.jsx("span", {
                        style: {
                            fontSize: 30,
                            fontWeight: 700,
                            color: n.t3
                        },
                        children: (v = x[0]) == null ? void 0 : v.toUpperCase()
                    })
                }), i.jsx("p", {
                    style: {
                        fontSize: 19,
                        fontWeight: 700,
                        letterSpacing: "-0.02em"
                    },
                    children: x
                }), i.jsxs("button", {
                    onClick: S,
                    style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        background: "transparent",
                        border: "none",
                        cursor: f != null && f.id ? "pointer" : "default",
                        color: n.t3,
                        fontFamily: "'SF Mono','Fira Code',monospace",
                        fontSize: 13,
                        letterSpacing: "0.04em"
                    },
                    children: [y, (f == null ? void 0 : f.id) && (u ? i.jsx(M.Check, {
                        s: 13,
                        c: n.ok
                    }) : i.jsx(M.Copy, {
                        s: 13,
                        c: n.t3
                    }))]
                })]
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 9
                },
                children: [i.jsx(vn, {
                    icon: i.jsx(M.Cog, {
                        s: 19,
                        c: n.t2
                    }),
                    title: "Sozlamalar",
                    sub: "Limitlar, xavfsizlik, bildirishnoma",
                    onClick: () => o("settings")
                }), i.jsx(vn, {
                    icon: i.jsx(M.Send, {
                        s: 19,
                        c: n.t2
                    }),
                    title: "Ilova",
                    sub: "SMS ulagich — bank kodlarini avtomatlashtiradi",
                    onClick: () => o("app")
                }), i.jsx(vn, {
                    icon: i.jsx(M.Globe, {
                        s: 19,
                        c: n.t2
                    }),
                    title: "Ilova tili",
                    sub: b,
                    onClick: k => {
                        $t(k),
                            l("lang")
                    }
                }), i.jsx(vn, {
                    icon: i.jsx(M.Help, {
                        s: 19,
                        c: n.t2
                    }),
                    title: "Qo'llab-quvvatlash",
                    onClick: k => {
                        $t(k),
                            l("help")
                    }
                }), i.jsx(vn, {
                    icon: i.jsx(M.Info, {
                        s: 19,
                        c: n.t2
                    }),
                    title: "Ilova haqida",
                    onClick: k => {
                        $t(k),
                            l("about")
                    }
                }), i.jsx(vn, {
                    icon: i.jsx(M.Theme, {
                        s: 19,
                        c: n.t2
                    }),
                    title: "Mavzuni o'zgartirish",
                    sub: {
                        amoled: "Qora",
                        stitch: "To'q ko'k",
                        light: "Yorug'"
                    }[e],
                    onClick: k => {
                        $t(k),
                            l("theme")
                    }
                })]
            }), s === "lang" && i.jsx(fi, {
                title: "Ilova tili",
                onClose: () => l(null),
                children: i.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 8
                    },
                    children: ec.map(k => {
                        const j = a === k.id;
                        return i.jsxs("button", {
                            onClick: () => {
                                W.select(),
                                    c(k.id),
                                    l(null)
                            }
                            ,
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                padding: "13px 15px",
                                borderRadius: 14,
                                cursor: "pointer",
                                background: j ? n.accSub : n.s1,
                                border: `1px solid ${j ? n.accBd : n.b1}`,
                                fontFamily: "inherit",
                                transition: "all .15s"
                            },
                            children: [i.jsx("span", {
                                style: {
                                    fontSize: 20
                                },
                                children: k.flag
                            }), i.jsx("span", {
                                style: {
                                    flex: 1,
                                    textAlign: "left",
                                    fontSize: 15,
                                    fontWeight: j ? 600 : 500,
                                    color: j ? n.acc : n.t1
                                },
                                children: k.label
                            }), i.jsx(M.Dot, {
                                s: 18,
                                c: j ? n.acc : n.t4,
                                on: j
                            })]
                        }, k.id)
                    }
                    )
                })
            }), s === "theme" && i.jsx(fi, {
                title: "Mavzuni tanlang",
                onClose: () => l(null),
                children: i.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 8
                    },
                    children: [{
                        id: "amoled",
                        label: "Qora",
                        note: "AMOLED ekran uchun",
                        swatch: "#000000",
                        ring: "rgba(255,255,255,0.16)"
                    }, {
                        id: "stitch",
                        label: "To'q ko'k",
                        note: "Yumshoq to'q fon",
                        swatch: "#0b1730",
                        ring: "rgba(120,170,255,0.3)"
                    }, {
                        id: "light",
                        label: "Yorug'",
                        note: "Kunduzi qulay",
                        swatch: "#F4F5F7",
                        ring: "rgba(16,19,26,0.14)"
                    }].map(k => {
                        const j = e === k.id;
                        return i.jsxs("button", {
                            onClick: () => {
                                W.select(),
                                    t(k.id),
                                    l(null)
                            }
                            ,
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                padding: "13px 15px",
                                borderRadius: 14,
                                cursor: "pointer",
                                background: j ? n.accSub : n.s1,
                                border: `1px solid ${j ? n.accBd : n.b1}`,
                                fontFamily: "inherit",
                                transition: "all .15s"
                            },
                            children: [i.jsx("span", {
                                style: {
                                    width: 34,
                                    height: 34,
                                    borderRadius: 11,
                                    flexShrink: 0,
                                    background: k.swatch,
                                    border: `1.5px solid ${k.ring}`,
                                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)"
                                }
                            }), i.jsxs("span", {
                                style: {
                                    flex: 1,
                                    textAlign: "left"
                                },
                                children: [i.jsx("span", {
                                    style: {
                                        display: "block",
                                        fontSize: 15,
                                        fontWeight: j ? 600 : 500,
                                        color: j ? n.acc : n.t1
                                    },
                                    children: k.label
                                }), i.jsx("span", {
                                    style: {
                                        display: "block",
                                        fontSize: 12,
                                        color: n.t3,
                                        marginTop: 1
                                    },
                                    children: k.note
                                })]
                            }), i.jsx(M.Dot, {
                                s: 18,
                                c: j ? n.acc : n.t4,
                                on: j
                            })]
                        }, k.id)
                    }
                    )
                })
            }), s === "help" && i.jsxs(fi, {
                title: "Qo'llab-quvvatlash",
                icon: i.jsx(M.Help, {
                    s: 26,
                    c: n.t2
                }),
                onClose: () => l(null),
                children: [i.jsx("p", {
                    style: {
                        textAlign: "center",
                        fontSize: 13,
                        color: n.t3,
                        marginTop: -8,
                        marginBottom: 16,
                        lineHeight: 1.55
                    },
                    children: "Savol yoki muammo bo'lsa yozing — kunning istalgan vaqtida javob beramiz."
                }), i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 8
                    },
                    children: [i.jsx("a", {
                        href: "tel:+998905890192",
                        style: {
                            textDecoration: "none"
                        },
                        children: i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                padding: "14px 15px",
                                borderRadius: 14,
                                background: n.s1,
                                border: `1px solid ${n.b1}`
                            },
                            children: [i.jsx("span", {
                                style: {
                                    flex: 1,
                                    fontFamily: "'SF Mono','Fira Code',monospace",
                                    fontSize: 14.5,
                                    color: n.t1,
                                    letterSpacing: "0.02em"
                                },
                                children: "+998 90 589 01 92"
                            }), i.jsx(M.Phone, {
                                s: 17,
                                c: n.acc
                            })]
                        })
                    }), i.jsx("a", {
                        href: "https://t.me/PremoLux",
                        target: "_blank",
                        rel: "noreferrer",
                        style: {
                            textDecoration: "none"
                        },
                        children: i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                padding: "14px 15px",
                                borderRadius: 14,
                                background: n.s1,
                                border: `1px solid ${n.b1}`
                            },
                            children: [i.jsx("span", {
                                style: {
                                    flex: 1,
                                    fontSize: 14.5,
                                    fontWeight: 500,
                                    color: n.t1
                                },
                                children: "@PremoLux"
                            }), i.jsx(M.Send, {
                                s: 17,
                                c: n.acc
                            })]
                        })
                    })]
                })]
            }), s === "about" && i.jsxs(fi, {
                title: "PremoLux",
                icon: i.jsx(M.Info, {
                    s: 26,
                    c: n.t2
                }),
                onClose: () => l(null),
                children: [i.jsx("p", {
                    style: {
                        textAlign: "center",
                        fontSize: 13.5,
                        color: n.t2,
                        lineHeight: 1.65,
                        marginTop: -8,
                        marginBottom: 18
                    },
                    children: "Telegram Premium buyurtmalarini avtomatik bajaruvchi boshqaruv paneli."
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 1,
                        borderRadius: 14,
                        overflow: "hidden",
                        border: `1px solid ${n.b1}`
                    },
                    children: [["Versiya", "1.0.0"], ["Kanal", "@PremoLux"], ["Yangilangan", "Avgust 2026"]].map(([k, j]) => i.jsxs("div", {
                        style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "12px 15px",
                            background: n.s1
                        },
                        children: [i.jsx("span", {
                            style: {
                                fontSize: 13.5,
                                color: n.t3
                            },
                            children: k
                        }), i.jsx("span", {
                            style: {
                                fontSize: 13.5,
                                fontWeight: 600,
                                color: n.t1,
                                fontFamily: "'SF Mono','Fira Code',monospace"
                            },
                            children: j
                        })]
                    }, k))
                })]
            })]
        })
    }
    , rh = ({ value: e, onChange: t, onDone: n, autoFocus: r }) => {
        const o = D()
            , s = w.useRef(null)
            , [l, a] = w.useState(!1)
            , c = Math.min(e.length, 4);
        return w.useEffect(() => {
            r && setTimeout(() => {
                var u;
                return (u = s.current) == null ? void 0 : u.focus()
            }
                , 120)
        }
            , []),
            i.jsxs("div", {
                onClick: () => {
                    var u;
                    return (u = s.current) == null ? void 0 : u.focus()
                }
                ,
                style: {
                    position: "relative",
                    cursor: "text"
                },
                children: [i.jsx("input", {
                    ref: s,
                    value: e,
                    inputMode: "numeric",
                    autoComplete: "one-time-code",
                    onFocus: () => a(!0),
                    onBlur: () => a(!1),
                    onChange: u => t(u.target.value.replace(/\D/g, "").slice(0, 5)),
                    onKeyDown: u => {
                        u.key === "Enter" && e.length === 5 && (n == null || n())
                    }
                    ,
                    style: {
                        position: "absolute",
                        inset: 0,
                        opacity: 0,
                        width: "100%",
                        height: "100%",
                        border: "none",
                        background: "transparent",
                        padding: 0,
                        cursor: "text",
                        fontSize: 16
                    }
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        gap: 8,
                        pointerEvents: "none"
                    },
                    children: [0, 1, 2, 3, 4].map(u => {
                        const h = e[u]
                            , g = l && u === c && e.length < 5
                            , f = !!h;
                        return i.jsx("span", {
                            style: {
                                flex: 1,
                                height: 56,
                                borderRadius: 12,
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: f ? o.s2 : o.s1,
                                border: `1.5px solid ${g ? o.b3 : f ? o.b2 : o.b1}`,
                                boxShadow: g ? `0 0 0 3px ${o.accSub}` : "none",
                                transition: "all .18s cubic-bezier(.2,0,0,1)"
                            },
                            children: f ? i.jsx("span", {
                                className: "digit",
                                style: {
                                    fontFamily: "'SF Mono','Fira Code',monospace",
                                    fontSize: 26,
                                    fontWeight: 700,
                                    color: o.t1,
                                    lineHeight: 1
                                },
                                children: h
                            }, h + "-" + u) : g ? i.jsx("span", {
                                className: "caret",
                                style: {
                                    width: 2,
                                    height: 24,
                                    borderRadius: 1,
                                    background: o.acc
                                }
                            }) : i.jsx("span", {
                                style: {
                                    width: 8,
                                    height: 2,
                                    borderRadius: 1,
                                    background: o.t4
                                }
                            })
                        }, u)
                    }
                    )
                })]
            })
    }
    , ih = "https://premolux-beckend.onrender.com";
class pi extends Error {
    constructor(t, n, r) {
        super(r || n || "Xatolik yuz berdi"),
            this.status = t,
            this.code = n
    }
}
const oh = () => {
    var e, t;
    try {
        const n = (t = (e = window.Telegram) == null ? void 0 : e.WebApp) == null ? void 0 : t.initData;
        return n ? {
            Authorization: `tma ${n}`
        } : {}
    } catch {
        return {}
    }
}
    , hi = async (e, { method: t = "GET", body: n, timeout: r = 25e3 } = {}) => {
        const o = new AbortController
            , s = setTimeout(() => o.abort(), r);
        try {
            const l = await fetch(`${ih}${e}`, {
                method: t,
                headers: {
                    "Content-Type": "application/json",
                    ...oh()
                },
                body: n ? JSON.stringify(n) : void 0,
                signal: o.signal
            });
            clearTimeout(s);
            let a = null;
            try {
                a = await l.json()
            } catch { }
            if (!l.ok)
                throw new pi(l.status, a == null ? void 0 : a.code, (a == null ? void 0 : a.message) || `Server xatosi (${l.status})`);
            return a
        } catch (l) {
            throw clearTimeout(s),
            l.name === "AbortError" ? new pi(0, "TIMEOUT", "Kutish vaqti tugadi") : l instanceof pi ? l : new pi(0, "NETWORK", "Tarmoqqa ulanib bo'lmadi")
        }
    }
    , He = {
        get: e => hi(e),
        post: (e, t) => hi(e, {
            method: "POST",
            body: t
        }),
        put: (e, t) => hi(e, {
            method: "PUT",
            body: t
        }),
        del: e => hi(e, {
            method: "DELETE"
        })
    }
    , sh = () => {
        const [e, t] = w.useState(typeof navigator < "u" ? navigator.onLine : !0);
        return w.useEffect(() => {
            const n = () => t(!0)
                , r = () => t(!1);
            return window.addEventListener("online", n),
                window.addEventListener("offline", r),
                () => {
                    window.removeEventListener("online", n),
                        window.removeEventListener("offline", r)
                }
        }
            , []),
            e
    }
    ;
let Sd = !0;
const bd = e => {
    Sd = e
}
    , W = (() => {
        const e = () => {
            var n, r;
            return (r = (n = window.Telegram) == null ? void 0 : n.WebApp) == null ? void 0 : r.HapticFeedback
        }
            , t = n => {
                if (Sd)
                    try {
                        n()
                    } catch { }
            }
            ;
        return {
            tap: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.impactOccurred("light")
            }
            ),
            press: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.impactOccurred("medium")
            }
            ),
            heavy: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.impactOccurred("heavy")
            }
            ),
            soft: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.impactOccurred("soft")
            }
            ),
            ok: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.notificationOccurred("success")
            }
            ),
            warn: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.notificationOccurred("warning")
            }
            ),
            err: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.notificationOccurred("error")
            }
            ),
            select: () => t(() => {
                var n;
                return (n = e()) == null ? void 0 : n.selectionChanged()
            }
            )
        }
    }
    )()
    , wd = w.createContext(() => { }
    )
    , Vt = () => w.useContext(wd)
    , tc = {
        ok: ({ c: e }) => i.jsx("svg", {
            width: "17",
            height: "17",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: e,
            strokeWidth: "2.4",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: i.jsx("path", {
                d: "M20 6L9 17l-5-5"
            })
        }),
        err: ({ c: e }) => i.jsx("svg", {
            width: "17",
            height: "17",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: e,
            strokeWidth: "2.2",
            strokeLinecap: "round",
            children: i.jsx("path", {
                d: "M18 6L6 18M6 6l12 12"
            })
        }),
        warn: ({ c: e }) => i.jsxs("svg", {
            width: "17",
            height: "17",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: e,
            strokeWidth: "1.9",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [i.jsx("path", {
                d: "M12 2L2 22h20L12 2z"
            }), i.jsx("path", {
                d: "M12 9v5M12 17.5h.01"
            })]
        }),
        info: ({ c: e }) => i.jsxs("svg", {
            width: "17",
            height: "17",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: e,
            strokeWidth: "1.9",
            strokeLinecap: "round",
            children: [i.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }), i.jsx("path", {
                d: "M12 11v5M12 8h.01"
            })]
        })
    }
    , lh = ({ t: e, onKill: t }) => {
        const n = D()
            , [r, o] = w.useState(!1)
            , l = {
                ok: n.ok,
                err: n.err,
                warn: n.warn,
                info: n.acc
            }[e.kind] || n.acc
            , a = tc[e.kind] || tc.info;
        return w.useEffect(() => {
            const c = setTimeout(() => o(!0), e.ms - 260)
                , u = setTimeout(() => t(e.id), e.ms);
            return () => {
                clearTimeout(c),
                    clearTimeout(u)
            }
        }
            , []),
            i.jsxs("div", {
                className: r ? "toastOut" : "toastIn",
                onClick: () => {
                    o(!0),
                        setTimeout(() => t(e.id), 240)
                }
                ,
                style: {
                    pointerEvents: "auto",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 11,
                    padding: "11px 15px 11px 12px",
                    borderRadius: 15,
                    background: n.id === "light" ? "rgba(255,255,255,0.97)" : n.id === "stitch" ? "rgba(9,17,34,0.94)" : "rgba(14,14,16,0.94)",
                    backdropFilter: "blur(26px) saturate(1.7)",
                    WebkitBackdropFilter: "blur(26px) saturate(1.7)",
                    border: `1px solid ${l}33`,
                    boxShadow: n.id === "light" ? "0 10px 34px rgba(16,19,26,0.14), 0 2px 6px rgba(16,19,26,0.06)" : `0 12px 40px rgba(0,0,0,0.55), inset 0 1px 0 ${n.b2}, 0 0 26px ${l}18`,
                    position: "relative",
                    overflow: "hidden",
                    maxWidth: 340,
                    minWidth: 210
                },
                children: [i.jsx("span", {
                    style: {
                        width: 30,
                        height: 30,
                        borderRadius: 10,
                        flexShrink: 0,
                        background: `${l}1c`,
                        border: `1px solid ${l}33`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    },
                    children: i.jsx(a, {
                        c: l
                    })
                }), i.jsxs("span", {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [i.jsx("span", {
                        style: {
                            display: "block",
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: n.t1,
                            letterSpacing: "-0.01em"
                        },
                        children: e.title
                    }), e.note && i.jsx("span", {
                        style: {
                            display: "block",
                            fontSize: 11.5,
                            color: n.t3,
                            marginTop: 1.5
                        },
                        children: e.note
                    })]
                }), i.jsx("span", {
                    className: "tBar",
                    style: {
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: 2,
                        background: `linear-gradient(90deg, ${l}, ${l}55)`,
                        animationDuration: `${e.ms}ms`
                    }
                })]
            })
    }
    , ah = ({ list: e, onKill: t }) => i.jsx("div", {
        style: {
            position: "fixed",
            top: "calc(12px + env(safe-area-inset-top,0px))",
            left: 0,
            right: 0,
            zIndex: 9500,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            padding: "0 16px",
            pointerEvents: "none"
        },
        children: e.map(n => i.jsx(lh, {
            t: n,
            onKill: t
        }, n.id))
    })
    , ch = () => {
        const e = D()
            , t = sh()
            , [n, r] = w.useState(!1)
            , [o, s] = w.useState(!1)
            , l = w.useRef(!1);
        return w.useEffect(() => {
            t ? l.current && (s(!0),
                setTimeout(() => {
                    r(!1),
                        l.current = !1
                }
                    , 1800)) : (l.current = !0,
                        r(!0),
                        s(!1))
        }
            , [t]),
            n ? i.jsx("div", {
                className: o ? "bannerOut" : "bannerIn",
                style: {
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 9600,
                    paddingTop: "env(safe-area-inset-top,0px)"
                },
                children: i.jsxs("div", {
                    style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 9,
                        padding: "10px 16px",
                        background: t ? e.ok : e.err,
                        color: "#fff"
                    },
                    children: [i.jsx("span", {
                        className: t ? void 0 : "dotBlink",
                        style: {
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: "#fff"
                        }
                    }), i.jsx("span", {
                        style: {
                            fontSize: 12.5,
                            fontWeight: 700,
                            letterSpacing: "-0.01em"
                        },
                        children: t ? "Qayta ulandi" : "Internet aloqasi yo'q"
                    })]
                })
            }) : null
    }
    , Sr = ({ children: e, onDelete: t, label: n = "O'chirish", disabled: r }) => {
        const o = D()
            , [s, l] = w.useState(0)
            , [a, c] = w.useState(!1)
            , [u, h] = w.useState(!1)
            , g = w.useRef(0)
            , f = w.useRef(0)
            , x = w.useRef(!1)
            , y = w.useRef(null)
            , S = w.useRef(!1)
            , b = 200
            , p = k => {
                r || (g.current = k.touches[0].clientX,
                    f.current = k.touches[0].clientY,
                    x.current = !0,
                    y.current = null)
            }
            , d = k => {
                if (!x.current)
                    return;
                const j = k.touches[0].clientX - g.current
                    , C = k.touches[0].clientY - f.current;
                if (!y.current) {
                    if (Math.abs(j) < 6 && Math.abs(C) < 6)
                        return;
                    if (y.current = Math.abs(j) > Math.abs(C) ? "x" : "y",
                        y.current === "y") {
                        x.current = !1;
                        return
                    }
                }
                k.preventDefault();
                let _ = j * .82;
                _ > 0 && (_ = _ * .22),
                    _ < -b && (_ = -b + (_ + b) * .28),
                    l(_);
                const F = _ <= -b + 6;
                F !== S.current && (S.current = F,
                    c(F),
                    F && W.press())
            }
            , m = () => {
                x.current && (x.current = !1,
                    S.current ? (W.heavy(),
                        S.current = !1,
                        c(!1),
                        h(!0),
                        l(0),
                        setTimeout(t, 210)) : l(0))
            }
            , v = Math.min(1, Math.abs(s) / b);
        return i.jsxs("div", {
            className: "swipeWrap",
            style: {
                position: "relative"
            },
            children: [i.jsxs("div", {
                style: {
                    position: "absolute",
                    inset: 0,
                    borderRadius: 13,
                    pointerEvents: "none",
                    opacity: u ? 0 : Math.max(0, Math.min(1, (Math.abs(s) - b * .5) / (b * .32))),
                    background: a ? `linear-gradient(90deg, ${o.err}47 0%, ${o.err}80 100%)` : `linear-gradient(90deg, ${o.err}14 0%, ${o.err}2e 100%)`,
                    border: `1px solid ${a ? o.err + "8c" : o.err + "33"}`,
                    boxShadow: a ? `inset 0 0 26px ${o.err}38` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: 20,
                    gap: 9,
                    transition: "background .16s, border-color .16s, box-shadow .16s, opacity .15s"
                },
                children: [i.jsx("span", {
                    style: {
                        fontSize: 11.5,
                        fontWeight: 700,
                        letterSpacing: "0.07em",
                        textTransform: "uppercase",
                        color: o.err,
                        whiteSpace: "nowrap",
                        opacity: a ? 1 : 0,
                        transform: `translateX(${a ? 0 : 10}px)`,
                        transition: "opacity .18s, transform .22s cubic-bezier(.2,.9,.3,1)"
                    },
                    children: "Qo'yib yuboring"
                }), i.jsx("span", {
                    className: a ? "revealPulse" : void 0,
                    style: {
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        flexShrink: 0,
                        background: a ? `${o.err}4d` : `${o.err}1f`,
                        border: `1px solid ${o.err}${a ? "99" : "40"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: Math.max(0, Math.min(1, (Math.abs(s) - b * .68) / (b * .2))),
                        transform: `scale(${.72 + v * .28})`,
                        transition: "background .16s, border-color .16s, transform .12s"
                    },
                    children: i.jsx(M.Trash, {
                        s: 15,
                        c: o.err
                    })
                })]
            }), i.jsx("div", {
                className: "swipeRow",
                onTouchStart: p,
                onTouchMove: d,
                onTouchEnd: m,
                onTouchCancel: m,
                style: {
                    transform: `translateX(${s}px)`,
                    transition: x.current ? "none" : u ? "transform .2s cubic-bezier(.3,.9,.3,1)" : "transform .38s cubic-bezier(.24,.92,.28,1)",
                    touchAction: "pan-y"
                },
                children: e
            })]
        })
    }
    , uh = ({ item: e, onUndo: t, onClose: n }) => {
        const r = D()
            , o = 3
            , [s, l] = w.useState(o)
            , [a, c] = w.useState(!1);
        w.useEffect(() => {
            c(!1),
                l(o);
            const y = Date.now()
                , S = setInterval(() => {
                    const b = Math.max(0, o - (Date.now() - y) / 1e3);
                    l(b),
                        b <= 0 && (clearInterval(S),
                            c(!0),
                            setTimeout(n, 230))
                }
                    , 60);
            return () => clearInterval(S)
        }
            , [e.id]);
        const u = 14
            , h = 2 * Math.PI * u
            , g = s / o
            , x = s <= 1 ? r.err : r.acc;
        return i.jsx("div", {
            style: {
                position: "fixed",
                left: 0,
                right: 0,
                zIndex: 9400,
                bottom: "calc(112px + env(safe-area-inset-bottom,0px))",
                display: "flex",
                justifyContent: "center",
                padding: "0 16px",
                pointerEvents: "none"
            },
            children: i.jsxs("div", {
                className: a ? "undoOut" : "undoIn",
                style: {
                    pointerEvents: "auto",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "9px 10px 9px 12px",
                    borderRadius: 17,
                    width: "100%",
                    maxWidth: 390,
                    background: r.id === "light" ? "rgba(255,255,255,0.97)" : r.id === "stitch" ? "rgba(9,17,34,0.95)" : "rgba(15,15,17,0.95)",
                    backdropFilter: "blur(26px) saturate(1.7)",
                    WebkitBackdropFilter: "blur(26px) saturate(1.7)",
                    border: `1px solid ${r.b1}`,
                    boxShadow: r.id === "light" ? "0 8px 30px rgba(16,19,26,0.16), 0 2px 6px rgba(16,19,26,0.07)" : `0 14px 44px rgba(0,0,0,0.6), inset 0 1px 0 ${r.b2}`
                },
                children: [i.jsxs("span", {
                    style: {
                        position: "relative",
                        width: 36,
                        height: 36,
                        flexShrink: 0,
                        display: "block"
                    },
                    children: [i.jsxs("svg", {
                        width: "36",
                        height: "36",
                        style: {
                            transform: "rotate(-90deg)",
                            display: "block"
                        },
                        children: [i.jsx("circle", {
                            cx: "18",
                            cy: "18",
                            r: u,
                            fill: "none",
                            stroke: r.b1,
                            strokeWidth: "2.4"
                        }), i.jsx("circle", {
                            cx: "18",
                            cy: "18",
                            r: u,
                            fill: "none",
                            stroke: x,
                            strokeWidth: "2.4",
                            strokeLinecap: "round",
                            strokeDasharray: h,
                            strokeDashoffset: h * (1 - g),
                            style: {
                                transition: "stroke-dashoffset .09s linear, stroke .25s"
                            }
                        })]
                    }), i.jsx("span", {
                        style: {
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "'SF Mono','Fira Code',monospace",
                            fontSize: 13,
                            fontWeight: 700,
                            color: x,
                            transition: "color .25s"
                        },
                        children: Math.ceil(s)
                    })]
                }), i.jsxs("span", {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [i.jsx("span", {
                        style: {
                            display: "block",
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: r.t1,
                            letterSpacing: "-0.01em",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap"
                        },
                        children: e.title
                    }), e.note && i.jsx("span", {
                        style: {
                            display: "block",
                            fontSize: 11.5,
                            color: r.t3,
                            marginTop: 1.5,
                            fontFamily: "'SF Mono',monospace",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap"
                        },
                        children: e.note
                    })]
                }), i.jsxs("button", {
                    onClick: () => {
                        W.ok(),
                            c(!0),
                            t(),
                            setTimeout(n, 200)
                    }
                    ,
                    style: {
                        flexShrink: 0,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "9px 14px",
                        borderRadius: 12,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        fontSize: 12.5,
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                        background: r.acc,
                        color: r.accTxt,
                        border: `1px solid ${r.accBd}`,
                        WebkitTapHighlightColor: "transparent",
                        touchAction: "manipulation"
                    },
                    children: [i.jsxs("svg", {
                        width: "14",
                        height: "14",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: r.accTxt,
                        strokeWidth: "2.1",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [i.jsx("path", {
                            d: "M4 9h11a5 5 0 010 10h-3"
                        }), i.jsx("path", {
                            d: "M8 5L4 9l4 4"
                        })]
                    }), "Qaytarish"]
                })]
            })
        })
    }
    , nc = ["#FFD166", "#06D6A0", "#4CC9F0", "#F72585", "#B5179E", "#FFFFFF"]
    , dh = ({ n: e = 54 }) => {
        const t = w.useRef(null);
        return t.current || (t.current = Array.from({
            length: e
        }, (n, r) => {
            const o = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.25
                , s = 180 + Math.random() * 320;
            return {
                i: r,
                cx: Math.cos(o) * s,
                cy: Math.sin(o) * s + 260 + Math.random() * 160,
                cr: `${Math.random() * 1080 - 540}deg`,
                cs: (.4 + Math.random() * .5).toFixed(2),
                cd: `${(1.5 + Math.random() * 1.1).toFixed(2)}s`,
                w: 4 + Math.random() * 5,
                h: 7 + Math.random() * 10,
                col: nc[r % nc.length],
                round: Math.random() > .6,
                delay: `${(Math.random() * .32).toFixed(2)}s`
            }
        }
        )),
            i.jsx("span", {
                style: {
                    position: "absolute",
                    left: "50%",
                    top: "46%",
                    pointerEvents: "none",
                    zIndex: 3
                },
                children: t.current.map(n => i.jsx("span", {
                    className: "conf",
                    style: {
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: n.w,
                        height: n.round ? n.w : n.h,
                        borderRadius: n.round ? "50%" : 1.5,
                        background: n.col,
                        "--cx": `${n.cx}px`,
                        "--cy": `${n.cy}px`,
                        "--cr": n.cr,
                        "--cs": n.cs,
                        "--cd": n.cd,
                        animationDelay: n.delay
                    }
                }, n.i))
            })
    }
    , fh = ({ total: e, onClose: t }) => {
        const n = D()
            , [r, o] = w.useState(!1);
        return w.useEffect(() => {
            W.ok();
            const s = setTimeout(() => W.press(), 260)
                , l = setTimeout(() => {
                    o(!0),
                        setTimeout(t, 320)
                }
                    , 3600);
            return () => {
                clearTimeout(s),
                    clearTimeout(l)
            }
        }
            , []),
            i.jsxs("div", {
                onClick: () => {
                    o(!0),
                        setTimeout(t, 300)
                }
                ,
                style: {
                    position: "fixed",
                    inset: 0,
                    zIndex: 9600,
                    overflow: "hidden",
                    cursor: "pointer",
                    background: n.id === "light" ? "rgba(244,245,247,0.92)" : "rgba(6,6,9,0.9)",
                    backdropFilter: "blur(18px)",
                    WebkitBackdropFilter: "blur(18px)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: r ? 0 : 1,
                    transition: "opacity .3s"
                },
                children: [i.jsx("span", {
                    className: "glowUp",
                    style: {
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        background: `radial-gradient(ellipse 60% 40% at 50% 44%, ${n.ok}2e 0%, transparent 65%)`
                    }
                }), i.jsx(dh, {}), i.jsxs("span", {
                    style: {
                        position: "relative",
                        width: 104,
                        height: 104,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 26
                    },
                    children: [i.jsx("span", {
                        className: "burstRing",
                        style: {
                            position: "absolute",
                            inset: 0,
                            borderRadius: "50%",
                            border: `2px solid ${n.ok}`
                        }
                    }), i.jsx("span", {
                        className: "burstRing",
                        style: {
                            position: "absolute",
                            inset: 0,
                            borderRadius: "50%",
                            border: `1.5px solid ${n.acc}`,
                            animationDelay: ".14s"
                        }
                    }), i.jsx("span", {
                        className: "starPop2",
                        style: {
                            width: 88,
                            height: 88,
                            borderRadius: 30,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: `linear-gradient(145deg, ${n.ok}2e, ${n.ok}0f)`,
                            border: `2px solid ${n.ok}`,
                            boxShadow: `0 0 46px ${n.ok}55, inset 0 0 26px ${n.ok}1f`
                        },
                        children: i.jsx("svg", {
                            width: "42",
                            height: "42",
                            viewBox: "0 0 24 24",
                            fill: n.ok,
                            stroke: "none",
                            children: i.jsx("path", {
                                d: "M12 2.2c.75 4.9 3 7.15 7.9 7.9-4.9.75-7.15 3-7.9 7.9-.75-4.9-3-7.15-7.9-7.9 4.9-.75 7.15-3 7.9-7.9z",
                                transform: "translate(0,2)"
                            })
                        })
                    })]
                }), i.jsx("p", {
                    className: "rise2",
                    style: {
                        animationDelay: ".3s",
                        fontSize: 11,
                        fontWeight: 700,
                        color: n.ok,
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        marginBottom: 10
                    },
                    children: "Bajarildi"
                }), i.jsxs("h2", {
                    className: "rise2",
                    style: {
                        animationDelay: ".38s",
                        fontSize: 30,
                        fontWeight: 800,
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        textAlign: "center"
                    },
                    children: [e, " ta premium"]
                }), i.jsx("p", {
                    className: "rise2",
                    style: {
                        animationDelay: ".46s",
                        fontSize: 14,
                        color: n.t3,
                        marginTop: 10,
                        textAlign: "center",
                        maxWidth: 250,
                        lineHeight: 1.55
                    },
                    children: "Barcha oqimlar muvaffaqiyatli yakunlandi"
                }), i.jsx("span", {
                    className: "rise2",
                    style: {
                        animationDelay: ".58s",
                        marginTop: 26
                    },
                    children: i.jsx(Z, {
                        sz: "lg",
                        onClick: () => {
                            o(!0),
                                setTimeout(t, 300)
                        }
                        ,
                        children: "Davom etish"
                    })
                })]
            })
    }
    , Yo = [{
        key: "num",
        label: "Raqam",
        note: "/GetNumber yuborildi"
    }, {
        key: "code",
        label: "Kod",
        note: "Get code bosildi"
    }, {
        key: "login",
        label: "Login",
        note: "Hisobga kirildi"
    }, {
        key: "card",
        label: "Karta",
        note: "Forma to'ldirilmoqda"
    }, {
        key: "done",
        label: "Premium",
        note: "Faollashtirildi"
    }]
    , ph = ({ lane: e }) => {
        var l;
        const t = D()
            , n = qr(e.bankId)
            , r = e.step
            , o = r >= Yo.length
            , s = e.failed;
        return i.jsxs("div", {
            style: {
                ...ne(t, .04),
                borderRadius: 15,
                padding: "12px 13px",
                position: "relative",
                overflow: "hidden",
                border: `1px solid ${o ? t.ok + "38" : s ? t.err + "38" : t.b1}`
            },
            children: [!o && !s && i.jsx("span", {
                style: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1.5,
                    overflow: "hidden"
                },
                children: i.jsx("span", {
                    className: "scan",
                    style: {
                        display: "block",
                        width: "36%",
                        height: "100%",
                        background: `linear-gradient(90deg,transparent,${t.acc},transparent)`
                    }
                })
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 10
                },
                children: [i.jsx(An, {
                    bid: e.bankId,
                    n: 30
                }), i.jsxs("div", {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: [i.jsx("p", {
                        style: {
                            fontSize: 13,
                            fontWeight: 600,
                            letterSpacing: "-0.01em"
                        },
                        children: n.name
                    }), i.jsxs("p", {
                        style: {
                            fontSize: 11,
                            color: t.t3,
                            marginTop: 1,
                            fontFamily: "'SF Mono',monospace"
                        },
                        children: ["•••• ", e.card]
                    })]
                }), o ? i.jsx(Yt, {
                    v: "ok",
                    children: "Premium"
                }) : s ? i.jsx(Yt, {
                    v: "err",
                    children: "Xato"
                }) : i.jsxs("span", {
                    style: {
                        fontFamily: "'SF Mono',monospace",
                        fontSize: 11,
                        color: t.t3
                    },
                    children: [r + 1, "/5"]
                })]
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    marginBottom: 10,
                    padding: "7px 10px",
                    borderRadius: 9,
                    background: t.s1,
                    border: `1px solid ${t.b1}`
                },
                children: [i.jsx(M.Sig, {
                    s: 12,
                    c: e.num ? t.acc : t.t4
                }), i.jsx("span", {
                    style: {
                        flex: 1,
                        fontFamily: "'SF Mono','Fira Code',monospace",
                        fontSize: 12.5,
                        color: e.num ? t.t1 : t.t4,
                        letterSpacing: "0.03em"
                    },
                    children: e.num || "raqam kutilmoqda…"
                }), e.code && i.jsx("span", {
                    style: {
                        fontFamily: "'SF Mono',monospace",
                        fontSize: 12,
                        fontWeight: 700,
                        color: t.acc,
                        letterSpacing: "0.14em"
                    },
                    children: e.code
                })]
            }), i.jsx("div", {
                style: {
                    display: "flex",
                    alignItems: "center"
                },
                children: Yo.map((a, c) => {
                    const u = c < r
                        , h = c === r && !o && !s
                        , g = s && c === r ? t.err : u ? t.ok : h ? t.acc : t.b2;
                    return i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            flex: c < 4 ? 1 : "none"
                        },
                        children: [i.jsxs("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: 4,
                                position: "relative"
                            },
                            children: [h && i.jsx("span", {
                                className: "ping",
                                style: {
                                    position: "absolute",
                                    top: 0,
                                    width: 11,
                                    height: 11,
                                    borderRadius: "50%",
                                    background: t.acc
                                }
                            }), i.jsx("span", {
                                style: {
                                    width: 11,
                                    height: 11,
                                    borderRadius: "50%",
                                    position: "relative",
                                    background: u || h || s && c === r ? g : "transparent",
                                    border: `1.5px solid ${g}`,
                                    transition: "all .3s"
                                }
                            }), i.jsx("span", {
                                style: {
                                    fontSize: 8.5,
                                    fontWeight: h ? 700 : 500,
                                    letterSpacing: "0.02em",
                                    color: u ? t.ok : h ? t.acc : t.t4
                                },
                                children: a.label
                            })]
                        }), c < 4 && i.jsx("span", {
                            style: {
                                flex: 1,
                                height: 1.5,
                                margin: "0 4px",
                                marginBottom: 13,
                                borderRadius: 1,
                                background: u ? t.ok : t.b1,
                                transition: "background .3s"
                            }
                        })]
                    }, a.key)
                }
                )
            }), i.jsx("p", {
                style: {
                    fontSize: 10.5,
                    color: s ? t.err : o ? t.ok : t.t3,
                    marginTop: 9
                },
                children: s ? "Karta rad etildi" : o ? "Premium faollashtirildi" : (l = Yo[r]) == null ? void 0 : l.note
            })]
        })
    }
    , hh = ({ goto: e }) => {
        const t = D()
            , n = Vt()
            , { account: r, bots: o, people: s, setPeople: l, role: a, bump: c } = mn()
            , u = o.filter(E => E.connected)
            , h = a === "worker"
            , g = h ? !0 : r && u.length > 0
            , [f, x] = w.useState(1)
            , [y, S] = w.useState(null)
            , [b, p] = w.useState("")
            , [d, m] = w.useState("")
            , [v, k] = w.useState({})
            , [j, C] = w.useState([])
            , [_, F] = w.useState(0)
            , T = s.find(E => E.id === y)
            , z = E => {
                var L;
                return ((L = fn.find(O => O.id === E.bankId)) == null ? void 0 : L.name) || E.bankId
            }
            , R = E => [...new Set((E == null ? void 0 : E.cards.map(z)) || [])].map(L => {
                var O;
                return {
                    name: L,
                    id: ((O = fn.find(H => H.name === L)) == null ? void 0 : O.id) || L,
                    cards: E.cards.filter(H => z(H) === L && yt(H).left > 0 && yt(H).state !== "expired")
                }
            }
            ).filter(L => L.cards.length > 0)
            , X = T ? R(T) : []
            , G = X.length
            , he = Math.min(parseInt(b || "0", 10) || 0, G)
            , oe = X.slice(0, he)
            , te = E => {
                const L = E.replace(/\D/g, "").slice(0, 2);
                p(L),
                    parseInt(L || "0", 10) > G ? (W.warn(),
                        m(`Sizda ${G} tagacha mumkin`)) : m("")
            }
            , P = () => {
                const E = {};
                oe.forEach(L => {
                    E[L.id] = L.cards[0].id
                }
                ),
                    k(E),
                    x(3)
            }
            , [A, Y] = w.useState(null)
            , ie = {
                queued: 0,
                getting_number: 0,
                logging_in: 1,
                got_code: 1,
                logging_full: 2,
                premium_pending: 3,
                otp_waiting: 3,
                checking: 4,
                confirmed: 5,
                failed: 4,
                login_failed: 4,
                waiting_stuck: 4
            }
            , I = (E, L, O) => {
                let H = !1;
                const J = async () => {
                    var ve;
                    if (!H) {
                        try {
                            const ye = await He.get(`/orders/${E}`);
                            if (C(ht => ht.map((yn, Kr) => {
                                var Gt;
                                const Qt = (Gt = ye == null ? void 0 : ye.lanes) == null ? void 0 : Gt[Kr];
                                if (!Qt)
                                    return yn;
                                const yo = ["failed", "login_failed", "waiting_stuck"].includes(Qt.status);
                                return {
                                    ...yn,
                                    num: Qt.phoneNumber || yn.num,
                                    step: ie[Qt.status] ?? yn.step,
                                    failed: yo
                                }
                            }
                            )),
                                ((ye == null ? void 0 : ye.lanes) || []).every(ht => ["confirmed", "failed", "login_failed", "waiting_stuck"].includes(ht.status)) && ((ve = ye == null ? void 0 : ye.lanes) != null && ve.length)) {
                                ye.lanes.forEach((ht, yn) => {
                                    var Kr;
                                    if (ht.status === "confirmed") {
                                        W.ok(),
                                            c == null || c();
                                        const Qt = (Kr = L[yn]) == null ? void 0 : Kr.cardId;
                                        Qt && l(yo => yo.map(Gt => Gt.id === O ? {
                                            ...Gt,
                                            cards: Gt.cards.map(Xr => Xr.id === Qt ? {
                                                ...Xr,
                                                used: (Xr.used || 0) + 1
                                            } : Xr)
                                        } : Gt))
                                    }
                                }
                                );
                                try {
                                    localStorage.removeItem("premolux_active_order")
                                } catch { }
                                return
                            }
                        } catch { }
                        H || setTimeout(J, 1500)
                    }
                }
                    ;
                return J(),
                    () => {
                        H = !0
                    }
            }
            ;
        w.useEffect(() => {
            var O;
            let E;
            try {
                E = localStorage.getItem("premolux_active_order")
            } catch {
                E = null
            }
            if (!E)
                return;
            let L;
            try {
                L = JSON.parse(E)
            } catch {
                return
            }
            !(L != null && L.orderId) || !((O = L == null ? void 0 : L.lanes) != null && O.length) || (S(L.personId),
                C(L.lanes),
                x(4),
                I(L.orderId, L.lanes, L.personId))
        }
            , []);
        const K = async () => {
            Y(null);
            let E;
            try {
                const H = await He.post("/orders/start", {
                    personId: T == null ? void 0 : T.id,
                    banks: oe.map(J => ({
                        bankId: J.id,
                        cardId: v[J.id] || J.cards[0].id
                    }))
                });
                E = H == null ? void 0 : H.orderId
            } catch (H) {
                W.err(),
                    Y(H.message),
                    n({
                        kind: "err",
                        title: "Ishga tushmadi",
                        note: H.message
                    });
                return
            }
            const L = T == null ? void 0 : T.id
                , O = oe.map((H, J) => {
                    const ve = H.cards.find(ye => ye.id === v[H.id]) || H.cards[0];
                    return {
                        key: J,
                        bankId: H.id,
                        cardId: ve.id,
                        card: ve.num.replace(/\s/g, "").slice(-4),
                        step: 0,
                        num: "",
                        code: "",
                        failed: !1
                    }
                }
                );
            if (C(O),
                x(4),
                W.heavy(),
                n({
                    kind: "info",
                    title: `${O.length} oqim ishga tushdi`,
                    note: T == null ? void 0 : T.name,
                    ms: 3200
                }),
                !!E) {
                try {
                    localStorage.setItem("premolux_active_order", JSON.stringify({
                        orderId: E,
                        personId: L,
                        lanes: O
                    }))
                } catch { }
                I(E, O, L)
            }
        }
            , B = () => {
                x(1),
                    S(null),
                    p(""),
                    m(""),
                    k({}),
                    C([]);
                try {
                    localStorage.removeItem("premolux_active_order")
                } catch { }
            }
            , U = j.length > 0 && j.every(E => E.step >= 5 || E.failed)
            , V = j.filter(E => E.step >= 5).length
            , q = w.useRef(!1);
        return w.useEffect(() => {
            U && !q.current && (q.current = !0,
                V === j.length && j.length > 0 ? setTimeout(() => F(j.length), 420) : n({
                    kind: V ? "warn" : "err",
                    title: `${V}/${j.length} premium olindi`,
                    note: `${j.length - V} ta karta rad etildi`,
                    ms: 3400
                })),
                U || (q.current = !1)
        }
            , [U]),
            g ? i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    maxWidth: 680
                },
                children: [_ > 0 && i.jsx(fh, {
                    total: _,
                    onClose: () => F(0)
                }), i.jsxs("div", {
                    style: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 12
                    },
                    children: [i.jsxs("div", {
                        children: [i.jsx("h1", {
                            style: {
                                fontSize: 24,
                                fontWeight: 800,
                                letterSpacing: "-0.03em",
                                lineHeight: 1.1
                            },
                            children: "Premium olish"
                        }), i.jsx("p", {
                            style: {
                                fontSize: 13,
                                color: t.t3,
                                marginTop: 3
                            },
                            children: f === 1 ? "Kartalar egasini tanlang" : f === 2 ? "Bir vaqtda nechta bankdan olinsin?" : f === 3 ? "Har bank uchun kartani belgilang" : "Oqimlar bir vaqtda ishlamoqda"
                        })]
                    }), f > 1 && f < 4 && i.jsx(Z, {
                        v: "ghost",
                        sz: "sm",
                        onClick: () => x(f - 1),
                        children: "Orqaga"
                    }), f === 4 && U && i.jsx(Z, {
                        v: "ghost",
                        sz: "sm",
                        onClick: B,
                        children: "Yangi"
                    }), f === 4 && !U && i.jsx(Z, {
                        v: "ghost",
                        sz: "sm",
                        onClick: () => {
                            W.warn(),
                                n({
                                    kind: "warn",
                                    title: "Bekor qilindi",
                                    note: "Boshidan boshlanadi"
                                }),
                                B()
                        }
                        ,
                        children: "Bekor qilish"
                    })]
                }), h && f === 1 && i.jsxs("div", {
                    style: {
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        padding: "10px 13px",
                        borderRadius: 11,
                        background: t.s1,
                        border: `1px solid ${t.b1}`
                    },
                    children: [i.jsx(M.Info, {
                        s: 14,
                        c: t.t3
                    }), i.jsx("span", {
                        style: {
                            fontSize: 12,
                            color: t.t3
                        },
                        children: "Yuqoridagi hisob va bot orqali ishlaysiz"
                    })]
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        alignItems: "center"
                    },
                    children: ["Shaxs", "Miqdor", "Kartalar", "Ishga tushdi"].map((E, L) => {
                        const O = L + 1
                            , H = f > O
                            , J = f === O;
                        return i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                flex: L < 3 ? 1 : "none"
                            },
                            children: [i.jsxs("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6
                                },
                                children: [i.jsx("span", {
                                    style: {
                                        width: 19,
                                        height: 19,
                                        borderRadius: "50%",
                                        flexShrink: 0,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 10,
                                        fontWeight: 700,
                                        transition: "all .25s",
                                        background: H ? t.ok : J ? t.acc : "transparent",
                                        border: `1.5px solid ${H ? t.ok : J ? t.acc : t.b2}`,
                                        color: H || J ? t.accTxt : t.t4
                                    },
                                    children: H ? i.jsx(M.Check, {
                                        s: 9,
                                        c: t.accTxt
                                    }) : O
                                }), i.jsx("span", {
                                    style: {
                                        fontSize: 11,
                                        fontWeight: J ? 700 : 400,
                                        color: H ? t.ok : J ? t.t1 : t.t4
                                    },
                                    children: E
                                })]
                            }), L < 3 && i.jsx("span", {
                                style: {
                                    flex: 1,
                                    height: 1,
                                    margin: "0 7px",
                                    background: H ? t.ok : t.b1,
                                    transition: "background .3s"
                                }
                            })]
                        }, E)
                    }
                    )
                }), f === 1 && i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 8
                    },
                    children: [!s.some(E => R(E).length > 0) && i.jsx(On, {
                        art: "card",
                        title: "Tayyor karta yo'q",
                        note: "Premium olish uchun kamida bitta shaxsda bo'sh limitli karta bo'lishi kerak.",
                        action: "Kartalarga o'tish",
                        onAction: () => e("cards")
                    }), s.map(E => {
                        const L = R(E)
                            , O = L.length === 0
                            , H = y === E.id;
                        return i.jsxs("button", {
                            disabled: O,
                            onClick: () => {
                                S(E.id),
                                    p(""),
                                    m(""),
                                    x(2)
                            }
                            ,
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                padding: "13px 14px",
                                borderRadius: 14,
                                cursor: O ? "not-allowed" : "pointer",
                                fontFamily: "inherit",
                                textAlign: "left",
                                opacity: O ? .4 : 1,
                                background: H ? t.accSub : t.s1,
                                border: `1px solid ${H ? t.accBd : t.b1}`,
                                transition: "all .16s"
                            },
                            children: [i.jsx("span", {
                                style: {
                                    width: 38,
                                    height: 38,
                                    borderRadius: 12,
                                    flexShrink: 0,
                                    background: t.s2,
                                    border: `1px solid ${t.b1}`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                },
                                children: i.jsx(M.User, {
                                    s: 16,
                                    c: t.t3
                                })
                            }), i.jsxs("span", {
                                style: {
                                    flex: 1,
                                    minWidth: 0
                                },
                                children: [i.jsx("span", {
                                    style: {
                                        display: "block",
                                        fontSize: 14,
                                        fontWeight: 600,
                                        letterSpacing: "-0.01em"
                                    },
                                    children: E.name
                                }), i.jsx("span", {
                                    style: {
                                        display: "block",
                                        fontSize: 11.5,
                                        color: t.t3,
                                        marginTop: 2
                                    },
                                    children: O ? "Bo'sh karta yo'q" : `${L.length} bank · ${L.reduce((J, ve) => J + ve.cards.length, 0)} karta`
                                })]
                            }), i.jsx("span", {
                                style: {
                                    display: "flex",
                                    marginRight: 2
                                },
                                children: L.slice(0, 3).map((J, ve) => i.jsx("span", {
                                    style: {
                                        marginLeft: ve ? -5 : 0
                                    },
                                    children: i.jsx(An, {
                                        bid: J.id,
                                        n: 21
                                    })
                                }, J.id))
                            }), i.jsx(M.Right, {
                                s: 13,
                                c: t.t3
                            })]
                        }, E.id)
                    }
                    )]
                }), f === 2 && T && i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 14
                    },
                    children: [i.jsxs("div", {
                        style: {
                            ...ne(t, .04),
                            borderRadius: 16,
                            padding: "18px 16px"
                        },
                        children: [i.jsx("p", {
                            style: {
                                fontSize: 11.5,
                                color: t.t3,
                                marginBottom: 3
                            },
                            children: T.name
                        }), i.jsxs("p", {
                            style: {
                                fontSize: 13.5,
                                color: t.t2,
                                marginBottom: 16
                            },
                            children: ["Bo'sh karta bor banklar: ", i.jsx("b", {
                                style: {
                                    color: t.t1,
                                    fontFamily: "'SF Mono',monospace"
                                },
                                children: G
                            })]
                        }), i.jsx("input", {
                            value: b,
                            onChange: E => te(E.target.value),
                            inputMode: "numeric",
                            placeholder: "0",
                            autoFocus: !0,
                            style: {
                                fontFamily: "'SF Mono','Fira Code',monospace",
                                fontSize: 44,
                                fontWeight: 800,
                                textAlign: "center",
                                padding: "14px 0",
                                letterSpacing: "-0.02em"
                            }
                        }), d && i.jsx("div", {
                            className: "shake",
                            style: {
                                marginTop: 11
                            },
                            children: i.jsxs("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "10px 13px",
                                    borderRadius: 11,
                                    background: `${t.warn}1a`,
                                    border: `1px solid ${t.warn}3d`
                                },
                                children: [i.jsx(M.Warn, {
                                    s: 14,
                                    c: t.warn
                                }), i.jsx("span", {
                                    style: {
                                        fontSize: 13,
                                        color: t.warn,
                                        fontWeight: 600
                                    },
                                    children: d
                                })]
                            })
                        }), i.jsxs("div", {
                            style: {
                                display: "flex",
                                gap: 7,
                                marginTop: 14,
                                flexWrap: "wrap"
                            },
                            children: [Array.from({
                                length: Math.min(G, 8)
                            }, (E, L) => L + 1).map(E => i.jsx("button", {
                                onClick: () => te(String(E)),
                                style: {
                                    minWidth: 42,
                                    padding: "8px 0",
                                    flex: 1,
                                    borderRadius: 10,
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                    fontSize: 14,
                                    fontWeight: 700,
                                    background: String(E) === b ? t.accSub : t.s1,
                                    border: `1px solid ${String(E) === b ? t.accBd : t.b1}`,
                                    color: String(E) === b ? t.acc : t.t2,
                                    transition: "all .15s"
                                },
                                children: E
                            }, E)), G > 8 && i.jsxs("button", {
                                onClick: () => te(String(G)),
                                style: {
                                    padding: "8px 14px",
                                    borderRadius: 10,
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                    fontSize: 13,
                                    fontWeight: 700,
                                    background: t.s1,
                                    border: `1px solid ${t.b1}`,
                                    color: t.t2
                                },
                                children: ["Max ", G]
                            })]
                        })]
                    }), i.jsx(Z, {
                        full: !0,
                        sz: "lg",
                        disabled: he < 1,
                        onClick: P,
                        children: he > 0 ? `${he} ta bank — kartalarni tanlash` : "Miqdorni kiriting"
                    })]
                }), f === 3 && i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 14
                    },
                    children: [i.jsx("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 8
                        },
                        children: oe.map(E => i.jsxs("div", {
                            style: {
                                ...ne(t, .04),
                                borderRadius: 14,
                                padding: "12px 13px"
                            },
                            children: [i.jsxs("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    marginBottom: E.cards.length > 1 ? 11 : 0
                                },
                                children: [i.jsx(An, {
                                    bid: E.id,
                                    n: 32
                                }), i.jsxs("div", {
                                    style: {
                                        flex: 1,
                                        minWidth: 0
                                    },
                                    children: [i.jsx("p", {
                                        style: {
                                            fontSize: 13.5,
                                            fontWeight: 600,
                                            letterSpacing: "-0.01em"
                                        },
                                        children: E.name
                                    }), i.jsx("p", {
                                        style: {
                                            fontSize: 11,
                                            color: t.t3,
                                            marginTop: 1
                                        },
                                        children: E.cards.length > 1 ? `${E.cards.length} karta — birini tanlang` : "1 karta"
                                    })]
                                }), E.cards.length === 1 && i.jsxs("span", {
                                    style: {
                                        fontFamily: "'SF Mono',monospace",
                                        fontSize: 12,
                                        color: t.acc
                                    },
                                    children: ["•••• ", E.cards[0].num.replace(/\s/g, "").slice(-4)]
                                })]
                            }), E.cards.length > 1 && i.jsx("div", {
                                style: {
                                    display: "flex",
                                    gap: 7,
                                    flexWrap: "wrap"
                                },
                                children: E.cards.map(L => {
                                    const O = v[E.id] === L.id
                                        , H = L.num.replace(/\s/g, "").slice(-4);
                                    return i.jsxs("button", {
                                        onClick: () => k(J => ({
                                            ...J,
                                            [E.id]: L.id
                                        })),
                                        style: {
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 6,
                                            padding: "7px 12px",
                                            borderRadius: 999,
                                            cursor: "pointer",
                                            fontSize: 12.5,
                                            fontWeight: O ? 700 : 500,
                                            fontFamily: "'SF Mono','Fira Code',monospace",
                                            background: O ? t.accSub : t.s1,
                                            border: `1px solid ${O ? t.accBd : t.b1}`,
                                            color: O ? t.acc : t.t2,
                                            transition: "all .15s"
                                        },
                                        children: [O && i.jsx(M.Check, {
                                            s: 11,
                                            c: t.acc
                                        }), "•••• ", H, i.jsxs("span", {
                                            style: {
                                                opacity: .6,
                                                fontSize: 10.5
                                            },
                                            children: [yt(L).left, " qoldi"]
                                        })]
                                    }, L.id)
                                }
                                )
                            })]
                        }, E.id))
                    }), A && i.jsx(Ot, {
                        msg: A
                    }), i.jsxs(Z, {
                        full: !0,
                        sz: "lg",
                        onClick: K,
                        children: [i.jsx(M.Play, {
                            s: 13,
                            c: t.accTxt
                        }), " ", oe.length, " ta oqimni ishga tushirish"]
                    })]
                }), f === 4 && i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 14
                    },
                    children: [i.jsxs("div", {
                        style: {
                            ...ne(t, .05),
                            borderRadius: 16,
                            padding: "14px 16px",
                            display: "flex",
                            alignItems: "center",
                            gap: 13,
                            border: `1px solid ${U ? t.ok + "38" : t.b2}`
                        },
                        children: [i.jsx("span", {
                            style: {
                                width: 42,
                                height: 42,
                                borderRadius: 13,
                                flexShrink: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: U ? `${t.ok}1f` : t.accSub,
                                border: `1px solid ${U ? t.ok + "40" : t.accBd}`
                            },
                            children: U ? i.jsx(M.Check, {
                                s: 19,
                                c: t.ok
                            }) : i.jsx(M.Spin, {
                                s: 18,
                                c: t.acc
                            })
                        }), i.jsxs("div", {
                            style: {
                                flex: 1
                            },
                            children: [i.jsx("p", {
                                style: {
                                    fontSize: 14.5,
                                    fontWeight: 700,
                                    letterSpacing: "-0.01em"
                                },
                                children: U ? `${V}/${j.length} premium olindi` : `${j.length} oqim ishlamoqda`
                            }), i.jsx("p", {
                                style: {
                                    fontSize: 12,
                                    color: t.t3,
                                    marginTop: 2
                                },
                                children: U ? "Barcha oqimlar tugadi" : `${T == null ? void 0 : T.name} · bir vaqtda`
                            })]
                        })]
                    }), i.jsx("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 9
                        },
                        children: j.map(E => i.jsx(ph, {
                            lane: E
                        }, E.key))
                    })]
                })]
            }) : i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    maxWidth: 680
                },
                children: [i.jsxs("div", {
                    children: [i.jsx("h1", {
                        style: {
                            fontSize: 24,
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1
                        },
                        children: "Premium olish"
                    }), i.jsx("p", {
                        style: {
                            fontSize: 13,
                            color: t.t3,
                            marginTop: 3
                        },
                        children: "Ishga tushirishdan oldin tizim sozlanishi kerak"
                    })]
                }), i.jsxs("div", {
                    style: {
                        ...ne(t, .04),
                        borderRadius: 16,
                        padding: "20px 18px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 14
                    },
                    children: [i.jsx("span", {
                        style: {
                            width: 46,
                            height: 46,
                            borderRadius: 14,
                            background: `${t.warn}1a`,
                            border: `1px solid ${t.warn}38`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        },
                        children: i.jsx(M.Lock, {
                            s: 20,
                            c: t.warn
                        })
                    }), i.jsxs("div", {
                        children: [i.jsx("p", {
                            style: {
                                fontWeight: 700,
                                fontSize: 15.5,
                                letterSpacing: "-0.02em"
                            },
                            children: "Tizim tayyor emas"
                        }), i.jsx("p", {
                            style: {
                                fontSize: 13,
                                color: t.t3,
                                marginTop: 4,
                                lineHeight: 1.55
                            },
                            children: "Quyidagilar ulanmaguncha buyurtma boshlanmaydi."
                        })]
                    }), i.jsx("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 8
                        },
                        children: [{
                            ok: !!r,
                            label: "Dostup hisob",
                            note: r || "ulanmagan"
                        }, {
                            ok: u.length > 0,
                            label: "Raqam beruvchi bot",
                            note: u.length ? u.map(E => E.username).join(", ") : "ulanmagan"
                        }].map(E => i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                padding: "11px 13px",
                                borderRadius: 11,
                                background: t.s1,
                                border: `1px solid ${E.ok ? t.ok + "33" : t.b1}`
                            },
                            children: [i.jsx("span", {
                                style: {
                                    width: 20,
                                    height: 20,
                                    borderRadius: "50%",
                                    flexShrink: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: E.ok ? `${t.ok}26` : t.s2,
                                    border: `1px solid ${E.ok ? t.ok + "4d" : t.b2}`
                                },
                                children: E.ok ? i.jsx(M.Check, {
                                    s: 10,
                                    c: t.ok
                                }) : i.jsx("span", {
                                    style: {
                                        width: 5,
                                        height: 5,
                                        borderRadius: "50%",
                                        background: t.t4
                                    }
                                })
                            }), i.jsx("span", {
                                style: {
                                    flex: 1,
                                    fontSize: 13,
                                    fontWeight: 600
                                },
                                children: E.label
                            }), i.jsx("span", {
                                style: {
                                    fontSize: 11.5,
                                    color: E.ok ? t.ok : t.t4,
                                    fontFamily: "'SF Mono',monospace",
                                    maxWidth: 130,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap"
                                },
                                children: E.note
                            })]
                        }, E.label))
                    }), i.jsx(Z, {
                        full: !0,
                        sz: "lg",
                        onClick: () => e("bots"),
                        children: "Botlar bo'limiga o'tish"
                    })]
                })]
            })
    }
    , rc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    , mh = e => {
        const t = n => Array.from({
            length: n
        }, () => rc[Math.floor(Math.random() * rc.length)]).join("");
        return `${e === "partner" ? "PLX" : "PLW"}-${t(4)}-${t(4)}-${t(4)}`
    }
    , gh = ({ c: e, onCopy: t, onKill: n }) => {
        const r = D()
            , [o, s] = w.useState(!1)
            , l = e.used
            , a = async c => {
                c.stopPropagation(),
                    await Al(e.code) && (W.ok(),
                        s(!0),
                        setTimeout(() => s(!1), 1300),
                        t == null || t())
            }
            ;
        return i.jsxs("div", {
            className: "codeIn",
            style: {
                position: "relative",
                overflow: "hidden",
                borderRadius: 15,
                padding: "13px 14px",
                background: l ? r.s1 : r.s2,
                border: `1px solid ${l ? r.b1 : o ? r.ok + "66" : r.accBd}`,
                opacity: l ? .55 : 1,
                transition: "all .25s"
            },
            children: [!l && i.jsx("span", {
                style: {
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    overflow: "hidden"
                },
                children: i.jsx("span", {
                    className: "scanLine",
                    style: {
                        display: "block",
                        height: "26%",
                        width: "100%",
                        background: `linear-gradient(180deg, transparent, ${r.accSub}, transparent)`
                    }
                })
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    marginBottom: 9,
                    position: "relative"
                },
                children: [i.jsx("span", {
                    style: {
                        fontSize: 9,
                        fontWeight: 700,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: l ? r.t4 : r.acc
                    },
                    children: e.kind === "partner" ? "Hamkor kodi" : "Ishchi kodi"
                }), i.jsx("span", {
                    style: {
                        flex: 1
                    }
                }), l ? i.jsx(Yt, {
                    children: "Ishlatilgan"
                }) : i.jsx(Yt, {
                    v: "acc",
                    children: "Bir martalik"
                })]
            }), i.jsx("div", {
                onClick: a,
                style: {
                    cursor: l ? "default" : "pointer",
                    position: "relative"
                },
                children: i.jsx("p", {
                    style: {
                        fontFamily: "'SF Mono','Fira Code',monospace",
                        fontSize: 15.5,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: o ? r.ok : l ? r.t3 : r.t1,
                        transition: "color .2s",
                        wordBreak: "break-all",
                        lineHeight: 1.4,
                        textDecoration: l ? "line-through" : "none",
                        textDecorationColor: r.t4
                    },
                    children: e.code.split("").map((c, u) => i.jsx("span", {
                        className: "charIn",
                        style: {
                            animationDelay: `${u * .016}s`
                        },
                        children: c
                    }, u))
                })
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginTop: 10,
                    position: "relative"
                },
                children: [i.jsx("span", {
                    style: {
                        flex: 1,
                        fontSize: 11,
                        color: r.t3
                    },
                    children: l ? `${e.usedBy} ishlatdi` : "Nusxalab yuboring"
                }), !l && i.jsx("button", {
                    onClick: a,
                    style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "7px 12px",
                        borderRadius: 10,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        fontSize: 12,
                        fontWeight: 700,
                        background: o ? r.okA : r.acc,
                        color: o ? r.ok : r.accTxt,
                        border: `1px solid ${o ? r.ok + "55" : r.accBd}`,
                        transition: "all .2s",
                        WebkitTapHighlightColor: "transparent"
                    },
                    children: o ? i.jsxs(i.Fragment, {
                        children: [i.jsx(M.Check, {
                            s: 12,
                            c: r.ok
                        }), "Nusxalandi"]
                    }) : i.jsxs(i.Fragment, {
                        children: [i.jsx(M.Copy, {
                            s: 12,
                            c: r.accTxt
                        }), "Nusxalash"]
                    })
                }), i.jsx("button", {
                    onClick: c => {
                        c.stopPropagation(),
                            W.tap(),
                            n(e.code)
                    }
                    ,
                    style: {
                        width: 30,
                        height: 30,
                        borderRadius: 9,
                        cursor: "pointer",
                        background: `${r.err}14`,
                        border: `1px solid ${r.err}30`,
                        color: r.err,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                    },
                    children: i.jsx(M.Trash, {
                        s: 13,
                        c: r.err
                    })
                })]
            })]
        })
    }
    , yh = ({ data: e, color: t, track: n }) => {
        const r = Math.max(...e, 1);
        return i.jsx("span", {
            style: {
                display: "flex",
                alignItems: "flex-end",
                gap: 2.5,
                height: 26
            },
            children: e.map((o, s) => i.jsx("span", {
                className: "bar",
                style: {
                    width: 4,
                    borderRadius: 1.5,
                    height: `${Math.max(12, o / r * 100)}%`,
                    background: s === e.length - 1 ? t : n,
                    animationDelay: `${s * .04}s`
                }
            }, s))
        })
    }
    , xh = ({ pct: e, size: t = 44, color: n, track: r }) => {
        const o = (t - 5) / 2
            , s = 2 * Math.PI * o;
        return i.jsxs("span", {
            style: {
                position: "relative",
                width: t,
                height: t,
                flexShrink: 0,
                display: "block"
            },
            children: [i.jsxs("svg", {
                width: t,
                height: t,
                style: {
                    transform: "rotate(-90deg)",
                    display: "block"
                },
                children: [i.jsx("circle", {
                    cx: t / 2,
                    cy: t / 2,
                    r: o,
                    stroke: r,
                    strokeWidth: "3.5",
                    fill: "none"
                }), i.jsx("circle", {
                    cx: t / 2,
                    cy: t / 2,
                    r: o,
                    stroke: n,
                    strokeWidth: "3.5",
                    fill: "none",
                    strokeLinecap: "round",
                    strokeDasharray: s,
                    strokeDashoffset: s * (1 - e / 100),
                    style: {
                        transition: "stroke-dashoffset .9s cubic-bezier(.2,.8,.3,1)"
                    }
                })]
            }), i.jsx("span", {
                style: {
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 800,
                    fontFamily: "'SF Mono',monospace"
                },
                children: e
            })]
        })
    }
    , Bl = e => e.split(" ").map(t => t[0]).join("").slice(0, 2).toUpperCase()
    , vh = ({ w: e, owner: t }) => {
        const n = D();
        return i.jsxs("div", {
            "data-row": !0,
            "data-worker": e.id,
            style: {
                ...ne(n, .04),
                borderRadius: 15,
                padding: "13px 14px",
                display: "flex",
                alignItems: "center",
                gap: 12
            },
            children: [i.jsxs("span", {
                style: {
                    position: "relative",
                    flexShrink: 0
                },
                children: [i.jsx("span", {
                    style: {
                        width: 42,
                        height: 42,
                        borderRadius: 13,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: n.s2,
                        border: `1px solid ${n.b1}`,
                        fontSize: 13,
                        fontWeight: 800,
                        color: n.t2
                    },
                    children: Bl(e.name)
                }), i.jsx("span", {
                    className: e.online ? "tick" : void 0,
                    style: {
                        position: "absolute",
                        right: -2,
                        bottom: -2,
                        width: 11,
                        height: 11,
                        borderRadius: "50%",
                        background: e.online ? n.ok : n.t4,
                        border: `2px solid ${n.bg}`
                    }
                })]
            }), i.jsxs("div", {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [i.jsx("p", {
                    style: {
                        fontSize: 14,
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                    },
                    children: e.name
                }), i.jsx("p", {
                    style: {
                        fontSize: 11.5,
                        color: n.t3,
                        marginTop: 2,
                        fontFamily: "'SF Mono',monospace"
                    },
                    children: e.tag
                }), i.jsxs("p", {
                    style: {
                        fontSize: 10.5,
                        color: e.online ? n.ok : n.t4,
                        marginTop: 3
                    },
                    children: [t ? `${t} · ` : "", e.online ? "Faol" : e.last]
                })]
            }), i.jsx(yh, {
                data: e.week,
                color: n.acc,
                track: n.b2
            }), i.jsxs("div", {
                style: {
                    textAlign: "right",
                    flexShrink: 0,
                    minWidth: 40
                },
                children: [i.jsx("p", {
                    style: {
                        fontSize: 19,
                        fontWeight: 800,
                        fontFamily: "'SF Mono',monospace",
                        letterSpacing: "-0.02em"
                    },
                    children: i.jsx(Qn, {
                        value: e.today
                    })
                }), i.jsx("p", {
                    style: {
                        fontSize: 9,
                        color: n.t3,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase"
                    },
                    children: "bugun"
                })]
            }), i.jsx(xh, {
                pct: e.ok,
                color: e.ok >= 90 ? n.ok : e.ok >= 80 ? n.warn : n.err,
                track: n.b1
            })]
        })
    }
    , Dn = (e, t) => (e.today || 0) + t.filter(n => n.parent === e.id).reduce((n, r) => n + (r.today || 0), 0)
    , Dl = (e, t) => Dn(e, t) * (e.price || 0)
    , nt = e => (e || 0).toLocaleString("ru-RU")
    , Os = 22
    , kh = 23
    , jh = () => {
        const e = new Date().getHours();
        return e >= Os && e < kh
    }
    , Sh = ({ partners: e, workers: t, onClose: n }) => {
        const r = D()
            , [o, s] = w.useState(new Date);
        w.useEffect(() => {
            const x = setInterval(() => s(new Date), 1e3);
            return () => clearInterval(x)
        }
            , []);
        const l = jh()
            , a = e.reduce((x, y) => x + Dn(y, t), 0)
            , c = e.reduce((x, y) => x + Dl(y, t), 0)
            , u = String(o.getHours()).padStart(2, "0")
            , h = String(o.getMinutes()).padStart(2, "0")
            , g = String(o.getSeconds()).padStart(2, "0")
            , f = () => {
                const x = new Date(o);
                x.setHours(Os, 0, 0, 0),
                    o >= x && x.setDate(x.getDate() + 1);
                const y = Math.max(0, x - o);
                return `${Math.floor(y / 36e5)} soat ${Math.floor(y % 36e5 / 6e4)} daqiqa`
            }
            ;
        return i.jsxs("div", {
            style: {
                ...ne(r, .05),
                borderRadius: 17,
                padding: "15px 16px",
                position: "relative",
                overflow: "hidden",
                border: `1px solid ${l ? r.warn + "4d" : r.b1}`
            },
            children: [l && i.jsx("span", {
                style: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1.5,
                    overflow: "hidden"
                },
                children: i.jsx("span", {
                    className: "scan",
                    style: {
                        display: "block",
                        width: "34%",
                        height: "100%",
                        background: `linear-gradient(90deg,transparent,${r.warn},transparent)`
                    }
                })
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 14
                },
                children: [i.jsx("span", {
                    className: l ? "tick" : void 0,
                    style: {
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: l ? r.warn : r.t4,
                        boxShadow: l ? `0 0 8px ${r.warn}` : "none"
                    }
                }), i.jsx("span", {
                    style: {
                        flex: 1,
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "0.13em",
                        textTransform: "uppercase",
                        color: l ? r.warn : r.t3
                    },
                    children: l ? "To'lov oynasi ochiq" : "To'lov oynasi yopiq"
                }), i.jsxs("span", {
                    style: {
                        fontFamily: "'SF Mono','Fira Code',monospace",
                        fontSize: 13,
                        fontWeight: 700,
                        color: l ? r.warn : r.t2,
                        fontVariantNumeric: "tabular-nums"
                    },
                    children: [u, ":", h, i.jsxs("span", {
                        style: {
                            opacity: .45
                        },
                        children: [":", g]
                    })]
                })]
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 12,
                    marginBottom: 14
                },
                children: [i.jsxs("div", {
                    children: [i.jsx("p", {
                        style: {
                            fontSize: 9.5,
                            color: r.t3,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: 5
                        },
                        children: "Bugun jami"
                    }), i.jsxs("p", {
                        style: {
                            fontSize: 27,
                            fontWeight: 800,
                            fontFamily: "'SF Mono',monospace",
                            letterSpacing: "-0.03em",
                            lineHeight: 1
                        },
                        children: [i.jsx(Qn, {
                            value: c
                        }), i.jsx("span", {
                            style: {
                                fontSize: 12,
                                fontWeight: 500,
                                color: r.t3,
                                marginLeft: 5
                            },
                            children: "so'm"
                        })]
                    })]
                }), i.jsxs("div", {
                    style: {
                        textAlign: "right"
                    },
                    children: [i.jsxs("p", {
                        style: {
                            fontSize: 12,
                            color: r.t2,
                            fontFamily: "'SF Mono',monospace"
                        },
                        children: [a, " premium"]
                    }), i.jsxs("p", {
                        style: {
                            fontSize: 11,
                            color: r.t3,
                            marginTop: 3
                        },
                        children: [e.length, " hamkor"]
                    })]
                })]
            }), i.jsx("p", {
                style: {
                    fontSize: 11,
                    color: r.t3,
                    marginBottom: 11,
                    lineHeight: 1.5
                },
                children: l ? "To'lov qabul qilingach sanoq nolga tushadi va yangi kun boshlanadi." : `Oyna ${Os}:00 da ochiladi — ${f()} qoldi. Zarur bo'lsa hozir ham yopish mumkin.`
            }), i.jsx(Ji, {
                tone: l ? r.warn : r.t3,
                label: c ? `Bosib turing — ${nt(c)} so'm qabul qilindi` : "Yopish uchun hisob yo'q",
                done: () => {
                    c && n()
                }
            })]
        })
    }
    , bh = [25e3, 28e3, 3e4, 35e3]
    , wh = ({ p: e, workers: t, onPrice: n, onSettle: r, onClose: o }) => {
        const s = D()
            , l = t.filter(b => b.parent === e.id)
            , a = Dn(e, t)
            , c = Dl(e, t)
            , u = Array.from({
                length: 7
            }, (b, p) => {
                var d;
                return (((d = e.week) == null ? void 0 : d[p]) || 0) + l.reduce((m, v) => {
                    var k;
                    return m + (((k = v.week) == null ? void 0 : k[p]) || 0)
                }
                    , 0)
            }
            )
            , h = l.filter(b => b.online).length
            , [g, f] = w.useState(!1)
            , [x, y] = w.useState(String(e.price || 0))
            , S = () => {
                const b = parseInt(x.replace(/\D/g, ""), 10) || 0;
                n(e.id, b),
                    f(!1),
                    W.ok()
            }
            ;
        return i.jsxs(Yr, {
            onClose: o,
            children: [i.jsx(Wl, {
                title: e.name,
                note: `ID ${e.tgId}`,
                onClose: o
            }), i.jsxs("div", {
                style: {
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 13,
                    maxHeight: "74vh",
                    overflowY: "auto"
                },
                children: [i.jsxs("div", {
                    style: {
                        padding: "14px 15px",
                        borderRadius: 15,
                        background: s.accSub,
                        border: `1px solid ${s.accBd}`
                    },
                    children: [i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            marginBottom: g ? 12 : 0
                        },
                        children: [i.jsxs("div", {
                            style: {
                                flex: 1
                            },
                            children: [i.jsx("p", {
                                style: {
                                    fontSize: 9.5,
                                    fontWeight: 700,
                                    color: s.t3,
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                    marginBottom: 5
                                },
                                children: "1 premium narxi"
                            }), i.jsxs("p", {
                                style: {
                                    fontSize: 22,
                                    fontWeight: 800,
                                    fontFamily: "'SF Mono',monospace",
                                    letterSpacing: "-0.03em",
                                    color: s.acc
                                },
                                children: [nt(e.price), i.jsx("span", {
                                    style: {
                                        fontSize: 11,
                                        fontWeight: 500,
                                        color: s.t3,
                                        marginLeft: 4
                                    },
                                    children: "so'm"
                                })]
                            })]
                        }), !g && i.jsx(Z, {
                            v: "ghost",
                            sz: "sm",
                            onClick: () => {
                                y(String(e.price || 0)),
                                    f(!0)
                            }
                            ,
                            children: "O'zgartirish"
                        })]
                    }), g && i.jsxs("div", {
                        className: "codeIn",
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 10
                        },
                        children: [i.jsx("input", {
                            value: nt(parseInt(x.replace(/\D/g, ""), 10) || 0),
                            onChange: b => y(b.target.value),
                            inputMode: "numeric",
                            autoFocus: !0,
                            onKeyDown: b => b.key === "Enter" && S(),
                            style: {
                                fontFamily: "'SF Mono',monospace",
                                fontSize: 20,
                                fontWeight: 800,
                                textAlign: "center",
                                padding: "12px 0"
                            }
                        }), i.jsx("div", {
                            style: {
                                display: "flex",
                                gap: 6
                            },
                            children: bh.map(b => i.jsx("button", {
                                onClick: () => {
                                    W.select(),
                                        y(String(b))
                                }
                                ,
                                style: {
                                    flex: 1,
                                    padding: "8px 0",
                                    borderRadius: 10,
                                    cursor: "pointer",
                                    fontSize: 11.5,
                                    fontWeight: 700,
                                    fontFamily: "'SF Mono',monospace",
                                    background: String(b) === x ? s.s3 : s.s1,
                                    border: `1px solid ${String(b) === x ? s.b3 : s.b1}`,
                                    color: String(b) === x ? s.t1 : s.t3,
                                    transition: "all .15s"
                                },
                                children: nt(b)
                            }, b))
                        }), i.jsxs("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 8
                            },
                            children: [i.jsx(Z, {
                                v: "ghost",
                                onClick: () => f(!1),
                                children: "Bekor"
                            }), i.jsxs(Z, {
                                onClick: S,
                                children: [i.jsx(M.Check, {
                                    s: 13,
                                    c: s.accTxt
                                }), "Saqlash"]
                            })]
                        })]
                    })]
                }), i.jsxs("div", {
                    style: {
                        padding: "14px 15px",
                        borderRadius: 15,
                        background: s.s1,
                        border: `1px solid ${c ? s.warn + "3d" : s.b1}`
                    },
                    children: [i.jsx("p", {
                        style: {
                            fontSize: 9.5,
                            fontWeight: 700,
                            color: s.t3,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 11
                        },
                        children: "Bugungi hisob"
                    }), i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            marginBottom: 12
                        },
                        children: [i.jsx("span", {
                            style: {
                                fontFamily: "'SF Mono',monospace",
                                fontSize: 15,
                                fontWeight: 700,
                                color: s.t1
                            },
                            children: a
                        }), i.jsx("span", {
                            style: {
                                fontSize: 12,
                                color: s.t3
                            },
                            children: "×"
                        }), i.jsx("span", {
                            style: {
                                fontFamily: "'SF Mono',monospace",
                                fontSize: 15,
                                fontWeight: 700,
                                color: s.t2
                            },
                            children: nt(e.price)
                        }), i.jsx("span", {
                            style: {
                                flex: 1,
                                height: 1,
                                background: s.b1
                            }
                        }), i.jsx("span", {
                            style: {
                                fontFamily: "'SF Mono',monospace",
                                fontSize: 19,
                                fontWeight: 800,
                                color: c ? s.warn : s.t3,
                                letterSpacing: "-0.02em"
                            },
                            children: nt(c)
                        })]
                    }), i.jsx(Ji, {
                        tone: s.warn,
                        label: c ? `Bosib turing — ${nt(c)} qabul qilindi` : "Hisob yo'q",
                        done: () => {
                            c && (r(e.id),
                                o())
                        }
                    })]
                }), i.jsxs("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(3,1fr)",
                        gap: 8
                    },
                    children: [i.jsx(be, {
                        label: "Bugun",
                        value: String(a),
                        color: s.acc
                    }), i.jsx(be, {
                        label: "Ishchi",
                        value: `${h}/${l.length}`,
                        color: h ? s.ok : s.t3
                    }), i.jsx(be, {
                        label: "Ulush",
                        value: `${e.share}%`
                    })]
                }), i.jsxs("div", {
                    style: {
                        padding: "14px 15px",
                        borderRadius: 14,
                        background: s.s1,
                        border: `1px solid ${s.b1}`
                    },
                    children: [i.jsx("p", {
                        style: {
                            fontSize: 9.5,
                            fontWeight: 700,
                            color: s.t3,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 12
                        },
                        children: "Oxirgi 7 kun"
                    }), i.jsx("div", {
                        style: {
                            display: "flex",
                            alignItems: "flex-end",
                            gap: 6,
                            height: 62
                        },
                        children: u.map((b, p) => {
                            const d = Math.max(...u, 1);
                            return i.jsxs("span", {
                                style: {
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 5
                                },
                                children: [i.jsx("span", {
                                    className: "bar",
                                    style: {
                                        width: "100%",
                                        maxWidth: 22,
                                        borderRadius: 4,
                                        height: `${Math.max(8, b / d * 44)}px`,
                                        background: p === 6 ? s.acc : s.b2,
                                        animationDelay: `${p * .05}s`
                                    }
                                }), i.jsx("span", {
                                    style: {
                                        fontSize: 9,
                                        color: p === 6 ? s.acc : s.t4,
                                        fontFamily: "'SF Mono',monospace"
                                    },
                                    children: b
                                })]
                            }, p)
                        }
                        )
                    })]
                }), i.jsxs("div", {
                    children: [i.jsx("p", {
                        style: {
                            fontSize: 9.5,
                            fontWeight: 700,
                            color: s.t3,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 9
                        },
                        children: "Ishchilari"
                    }), i.jsxs("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 7
                        },
                        children: [l.map(b => i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                padding: "10px 12px",
                                borderRadius: 12,
                                background: s.s1,
                                border: `1px solid ${s.b1}`
                            },
                            children: [i.jsxs("span", {
                                style: {
                                    position: "relative",
                                    flexShrink: 0
                                },
                                children: [i.jsx("span", {
                                    style: {
                                        width: 32,
                                        height: 32,
                                        borderRadius: 10,
                                        background: s.s2,
                                        border: `1px solid ${s.b1}`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 11,
                                        fontWeight: 800,
                                        color: s.t2
                                    },
                                    children: Bl(b.name)
                                }), i.jsx("span", {
                                    style: {
                                        position: "absolute",
                                        right: -2,
                                        bottom: -2,
                                        width: 9,
                                        height: 9,
                                        borderRadius: "50%",
                                        background: b.online ? s.ok : s.t4,
                                        border: `2px solid ${s.bg2}`
                                    }
                                })]
                            }), i.jsxs("span", {
                                style: {
                                    flex: 1,
                                    minWidth: 0
                                },
                                children: [i.jsx("span", {
                                    style: {
                                        display: "block",
                                        fontSize: 13,
                                        fontWeight: 600
                                    },
                                    children: b.name
                                }), i.jsx("span", {
                                    style: {
                                        display: "block",
                                        fontSize: 10.5,
                                        color: s.t3,
                                        fontFamily: "'SF Mono',monospace"
                                    },
                                    children: b.tag
                                })]
                            }), i.jsx("span", {
                                style: {
                                    fontFamily: "'SF Mono',monospace",
                                    fontSize: 15,
                                    fontWeight: 800
                                },
                                children: b.today
                            })]
                        }, b.id)), !l.length && i.jsx("p", {
                            style: {
                                fontSize: 12,
                                color: s.t3,
                                textAlign: "center",
                                padding: "14px 0"
                            },
                            children: "Ishchi yo'q"
                        })]
                    })]
                }), i.jsxs("div", {
                    children: [i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            marginBottom: 9
                        },
                        children: [i.jsx("p", {
                            style: {
                                flex: 1,
                                fontSize: 9.5,
                                fontWeight: 700,
                                color: s.t3,
                                letterSpacing: "0.12em",
                                textTransform: "uppercase"
                            },
                            children: "To'lov tarixi"
                        }), i.jsxs("span", {
                            style: {
                                fontSize: 11,
                                color: s.t3,
                                fontFamily: "'SF Mono',monospace"
                            },
                            children: ["jami ", nt(e.paid)]
                        })]
                    }), i.jsxs("div", {
                        style: {
                            borderRadius: 13,
                            overflow: "hidden",
                            border: `1px solid ${s.b1}`
                        },
                        children: [(e.history || []).map((b, p, d) => i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                padding: "11px 13px",
                                background: s.s1,
                                borderBottom: p < d.length - 1 ? `1px solid ${s.b1}` : "none"
                            },
                            children: [i.jsx("span", {
                                style: {
                                    fontFamily: "'SF Mono',monospace",
                                    fontSize: 12,
                                    color: s.t3,
                                    width: 44
                                },
                                children: b.d
                            }), i.jsxs("span", {
                                style: {
                                    flex: 1,
                                    fontSize: 12,
                                    color: s.t2
                                },
                                children: [b.n, " premium"]
                            }), i.jsx("span", {
                                style: {
                                    fontFamily: "'SF Mono',monospace",
                                    fontSize: 13,
                                    fontWeight: 700,
                                    color: s.ok
                                },
                                children: nt(b.s)
                            })]
                        }, p)), !(e.history || []).length && i.jsx("p", {
                            style: {
                                fontSize: 12,
                                color: s.t3,
                                textAlign: "center",
                                padding: "16px 0",
                                background: s.s1
                            },
                            children: "Hali to'lov bo'lmagan"
                        })]
                    })]
                })]
            })]
        })
    }
    , zh = () => {
        const e = D()
            , t = Vt()
            , { toss: n } = jd(e)
            , { role: r, partners: o, setPartners: s, workers: l, setWorkers: a, codes: c, setCodes: u } = mn()
            , h = r === "owner"
            , g = "me"
            , [f, x] = w.useState(h ? "partners" : "workers")
            , [y, S] = w.useState(null)
            , b = h ? l : l.filter(z => z.parent === g)
            , p = c.filter(z => z.kind === (f === "partners" ? "partner" : "worker") && (h ? z.by === "owner" : z.by === g))
            , d = b.filter(z => z.online).length
            , m = b.reduce((z, R) => z + R.today, 0)
            , v = o.reduce((z, R) => z + R.today + l.filter(X => X.parent === R.id).reduce((X, G) => X + G.today, 0), 0)
            , k = () => {
                const z = f === "partners" ? "partner" : "worker"
                    , R = {
                        code: mh(z),
                        kind: z,
                        by: h ? "owner" : g,
                        used: 0,
                        at: Date.now()
                    };
                u(X => [R, ...X]),
                    W.ok(),
                    t({
                        kind: "ok",
                        title: "Kod yaratildi",
                        note: "Nusxalab yuboring",
                        ms: 2600
                    })
            }
            , j = z => {
                u(R => R.filter(X => X.code !== z)),
                    W.warn(),
                    t({
                        kind: "warn",
                        title: "Kod o'chirildi"
                    })
            }
            , C = z => {
                var R;
                return z === "owner" || z === "me" ? "Siz" : ((R = o.find(X => X.id === z)) == null ? void 0 : R.name) || "—"
            }
            ;
        o.reduce((z, R) => z + Dn(R, l), 0);
        const _ = (z, R) => {
            s(X => X.map(G => G.id === z ? {
                ...G,
                price: R
            } : G)),
                t({
                    kind: "ok",
                    title: "Narx saqlandi",
                    note: `${nt(R)} so'm / premium`
                })
        }
            , F = () => {
                const z = new Date;
                return `${String(z.getDate()).padStart(2, "0")}.${String(z.getMonth() + 1).padStart(2, "0")}`
            }
            , T = z => {
                const R = o.filter(oe => z.includes(oe.id))
                    , X = R.reduce((oe, te) => oe + Dl(te, l), 0)
                    , G = R.reduce((oe, te) => oe + Dn(te, l), 0)
                    , he = F();
                s(oe => oe.map(te => {
                    if (!z.includes(te.id))
                        return te;
                    const P = Dn(te, l)
                        , A = P * (te.price || 0);
                    return P ? {
                        ...te,
                        today: 0,
                        week: [...(te.week || [0, 0, 0, 0, 0, 0, 0]).slice(1), 0],
                        paid: (te.paid || 0) + A,
                        orders: (te.orders || 0) + P,
                        history: [{
                            d: he,
                            n: P,
                            s: A
                        }, ...te.history || []].slice(0, 30)
                    } : te
                }
                )),
                    a(oe => oe.map(te => z.includes(te.parent) ? {
                        ...te,
                        today: 0,
                        week: [...(te.week || [0, 0, 0, 0, 0, 0, 0]).slice(1), 0]
                    } : te)),
                    W.heavy(),
                    t({
                        kind: "ok",
                        title: `${nt(X)} so'm qabul qilindi`,
                        note: `${G} premium · ${R.length} hamkor · yangi kun boshlandi`,
                        ms: 3600
                    })
            }
            ;
        return i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 18,
                maxWidth: 680
            },
            children: [y && i.jsx(wh, {
                p: o.find(z => z.id === y.id) || y,
                workers: l,
                onPrice: _,
                onSettle: z => T([z]),
                onClose: () => S(null)
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 12
                },
                children: [i.jsxs("div", {
                    children: [i.jsx("h1", {
                        style: {
                            fontSize: 24,
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1
                        },
                        children: "Jamoa"
                    }), i.jsx("p", {
                        style: {
                            fontSize: 13,
                            color: e.t3,
                            marginTop: 3
                        },
                        children: h ? "Taklif kodi orqali qo'shiladi" : "O'z ishchilaringiz"
                    })]
                }), i.jsxs(Z, {
                    sz: "sm",
                    onClick: k,
                    children: [i.jsx(M.Plus, {
                        s: 13,
                        c: e.accTxt
                    }), "Kod"]
                })]
            }), h && i.jsx("div", {
                style: {
                    display: "flex",
                    gap: 4,
                    padding: 4,
                    borderRadius: 14,
                    background: e.s1,
                    border: `1px solid ${e.b1}`
                },
                children: [{
                    id: "partners",
                    label: "Hamkorlar",
                    n: o.length
                }, {
                    id: "workers",
                    label: "Ishchilar",
                    n: l.length
                }].map(z => {
                    const R = f === z.id;
                    return i.jsxs("button", {
                        onClick: () => {
                            W.select(),
                                x(z.id)
                        }
                        ,
                        style: {
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 6,
                            padding: "9px 10px",
                            borderRadius: 10,
                            cursor: "pointer",
                            fontFamily: "inherit",
                            fontSize: 13,
                            fontWeight: R ? 700 : 500,
                            background: R ? e.s3 : "transparent",
                            border: `1px solid ${R ? e.b2 : "transparent"}`,
                            color: R ? e.t1 : e.t3,
                            transition: "all .18s cubic-bezier(.2,0,0,1)"
                        },
                        children: [z.label, i.jsx("span", {
                            style: {
                                fontFamily: "'SF Mono',monospace",
                                fontSize: 11,
                                opacity: .65
                            },
                            children: z.n
                        })]
                    }, z.id)
                }
                )
            }), f === "partners" && h ? i.jsxs("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 9
                },
                children: [i.jsx(be, {
                    label: "Hamkor",
                    value: String(o.length)
                }), i.jsx(be, {
                    label: "Bugun",
                    value: String(v),
                    color: e.acc
                }), i.jsx(be, {
                    label: "Kodlar",
                    value: String(p.length)
                })]
            }) : i.jsxs("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 9
                },
                children: [i.jsx(be, {
                    label: "Faol",
                    value: `${d}/${b.length}`,
                    color: d ? e.ok : e.t3
                }), i.jsx(be, {
                    label: "Bugun",
                    value: String(m),
                    color: e.acc
                }), i.jsx(be, {
                    label: "Kodlar",
                    value: String(p.length)
                })]
            }), p.length > 0 && i.jsxs("div", {
                children: [i.jsx(dt, {
                    children: "Faol taklif kodlari"
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 9
                    },
                    children: p.map(z => i.jsx(gh, {
                        c: z,
                        onKill: j
                    }, z.code))
                })]
            }), f === "partners" && h && o.length > 0 && i.jsx(Sh, {
                partners: o,
                workers: l,
                onClose: () => T(o.map(z => z.id))
            }), f === "partners" && h ? i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 9
                },
                children: [o.length > 0 && i.jsx(dt, {
                    children: "Hamkorlar"
                }), o.map(z => {
                    const R = l.filter(G => G.parent === z.id)
                        , X = z.today + R.reduce((G, he) => G + he.today, 0);
                    return i.jsx("div", {
                        "data-item": !0,
                        children: i.jsx(Sr, {
                            label: "Hamkor",
                            onDelete: () => {
                                const G = document.querySelector(`[data-partner="${z.id}"]`);
                                n(G, () => {
                                    s(he => he.filter(oe => oe.id !== z.id)),
                                        a(he => he.filter(oe => oe.parent !== z.id)),
                                        t({
                                            kind: "ok",
                                            title: "Hamkor o'chirildi",
                                            note: z.name
                                        })
                                }
                                )
                            }
                            ,
                            children: i.jsxs("div", {
                                "data-row": !0,
                                "data-partner": z.id,
                                className: "ho",
                                onClick: () => {
                                    W.tap(),
                                        S(z)
                                }
                                ,
                                style: {
                                    ...ne(e, .04),
                                    borderRadius: 15,
                                    padding: "13px 14px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                    cursor: "pointer"
                                },
                                children: [i.jsx("span", {
                                    style: {
                                        width: 40,
                                        height: 40,
                                        borderRadius: 13,
                                        flexShrink: 0,
                                        background: e.accSub,
                                        border: `1px solid ${e.accBd}`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 13,
                                        fontWeight: 800,
                                        color: e.acc
                                    },
                                    children: Bl(z.name)
                                }), i.jsxs("div", {
                                    style: {
                                        flex: 1,
                                        minWidth: 0
                                    },
                                    children: [i.jsx("p", {
                                        style: {
                                            fontSize: 14,
                                            fontWeight: 600,
                                            letterSpacing: "-0.01em",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap"
                                        },
                                        children: z.name
                                    }), i.jsxs("p", {
                                        style: {
                                            fontSize: 11,
                                            color: e.t3,
                                            marginTop: 2,
                                            fontFamily: "'SF Mono',monospace"
                                        },
                                        children: ["ID ", z.tgId, " · ", z.share, "%"]
                                    }), i.jsxs("p", {
                                        style: {
                                            fontSize: 10.5,
                                            color: e.t4,
                                            marginTop: 3
                                        },
                                        children: [R.length, " ishchi"]
                                    })]
                                }), i.jsxs("div", {
                                    style: {
                                        textAlign: "right",
                                        flexShrink: 0
                                    },
                                    children: [i.jsx("p", {
                                        style: {
                                            fontSize: 20,
                                            fontWeight: 800,
                                            fontFamily: "'SF Mono',monospace",
                                            letterSpacing: "-0.02em"
                                        },
                                        children: i.jsx(Qn, {
                                            value: X
                                        })
                                    }), i.jsx("p", {
                                        style: {
                                            fontSize: 9,
                                            color: e.t3,
                                            letterSpacing: "0.08em",
                                            textTransform: "uppercase"
                                        },
                                        children: "bugun"
                                    })]
                                }), i.jsx(M.Right, {
                                    s: 13,
                                    c: e.t3
                                })]
                            })
                        })
                    }, z.id)
                }
                ), !o.length && !p.length && i.jsx(On, {
                    art: "folder",
                    title: "Hamkor yo'q",
                    note: "Taklif kodi yaratib tanishingizga yuboring. Kod kiritgan odam hamkor bo'ladi.",
                    action: "Kod yaratish",
                    onAction: k
                })]
            }) : i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 9
                },
                children: [b.length > 0 && i.jsx(dt, {
                    children: "Ishchilar"
                }), b.map(z => i.jsx("div", {
                    "data-item": !0,
                    children: i.jsx(Sr, {
                        label: "Ishchi",
                        onDelete: () => {
                            const R = document.querySelector(`[data-worker="${z.id}"]`);
                            n(R, () => {
                                a(X => X.filter(G => G.id !== z.id)),
                                    t({
                                        kind: "ok",
                                        title: "Ishchi o'chirildi",
                                        note: z.name
                                    })
                            }
                            )
                        }
                        ,
                        children: i.jsx(vh, {
                            w: z,
                            owner: h ? C(z.parent) : null
                        })
                    })
                }, z.id)), !b.length && !p.length && i.jsx(On, {
                    art: "folder",
                    title: "Ishchi yo'q",
                    note: "Kod yaratib bering — kod kiritgan odam ishchi bo'ladi va sizning botingiz orqali ishlaydi.",
                    action: "Kod yaratish",
                    onAction: k
                })]
            })]
        })
    }
    , ic = "premolux-sms-relay.apk"
    , Ch = "1.4 MB"
    , _h = "https://github.com/miuisanikita-lab/premolux-relay5/releases/download/v1.0.0/app-debug.apk"
    , Ih = ({ c: e, y0: t, y1: n, spread: r }) => i.jsxs(i.Fragment, {
        children: [i.jsx("path", {
            className: "cordPull",
            d: `M${16 - r} ${t} L16 ${n}`,
            stroke: e,
            strokeWidth: "1",
            fill: "none",
            pathLength: "1"
        }), i.jsx("path", {
            className: "cordPull",
            d: `M${16 + r} ${t} L16 ${n}`,
            stroke: e,
            strokeWidth: "1",
            fill: "none",
            pathLength: "1",
            style: {
                animationDelay: ".03s"
            }
        })]
    })
    , Th = ({ phase: e, tone: t }) => {
        const n = D()
            , r = e === "done" ? n.ok : t;
        return e === "idle" ? i.jsxs("svg", {
            width: "34",
            height: "34",
            viewBox: "0 0 32 32",
            fill: "none",
            children: [i.jsx("circle", {
                cx: "16",
                cy: "16",
                r: "14",
                stroke: r,
                strokeWidth: "1.6"
            }), i.jsx("path", {
                d: "M16 9v11M11 15l5 5 5-5",
                stroke: r,
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })]
        }) : e === "done" ? i.jsxs("svg", {
            width: "34",
            height: "34",
            viewBox: "0 0 32 32",
            fill: "none",
            className: "checkPop",
            children: [i.jsx("circle", {
                cx: "16",
                cy: "16",
                r: "14",
                fill: `${r}1c`,
                stroke: r,
                strokeWidth: "1.6"
            }), i.jsx("path", {
                className: "checkLine",
                d: "M10 16.5l4 4 8-9",
                stroke: r,
                strokeWidth: "2.4",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                pathLength: "22"
            })]
        }) : i.jsxs("svg", {
            width: "34",
            height: "34",
            viewBox: "0 0 32 32",
            fill: "none",
            style: {
                overflow: "visible"
            },
            children: [i.jsxs("g", {
                className: "chuteSway",
                style: {
                    transformOrigin: "16px 6px"
                },
                children: [i.jsx("path", {
                    d: "M4 10 Q16 0 28 10 Q22 7 16 7 Q10 7 4 10Z",
                    fill: `${r}2a`,
                    stroke: r,
                    strokeWidth: "1.4",
                    strokeLinejoin: "round"
                }), i.jsx(Ih, {
                    c: r,
                    y0: 9.5,
                    y1: 19,
                    spread: 9
                })]
            }), i.jsxs("g", {
                className: "dlBounce",
                children: [i.jsx("rect", {
                    x: "11",
                    y: "19",
                    width: "10",
                    height: "9",
                    rx: "2",
                    fill: `${r}1c`,
                    stroke: r,
                    strokeWidth: "1.4"
                }), i.jsx("path", {
                    d: "M16 21v4.4M13.6 23.6l2.4 2.4 2.4-2.4",
                    stroke: r,
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                })]
            })]
        })
    }
    , Eh = ({ progress: e, phase: t, size: n = 118 }) => {
        const r = D()
            , o = r.acc
            , s = n / 2 - 5
            , l = 2 * Math.PI * s
            , a = Math.max(0, Math.min(1, e));
        return i.jsxs("span", {
            style: {
                position: "relative",
                width: n,
                height: n,
                display: "block",
                flexShrink: 0
            },
            children: [i.jsxs("svg", {
                width: n,
                height: n,
                style: {
                    transform: "rotate(-90deg)",
                    display: "block"
                },
                children: [i.jsx("circle", {
                    cx: n / 2,
                    cy: n / 2,
                    r: s,
                    fill: "none",
                    stroke: r.b1,
                    strokeWidth: "2.5"
                }), i.jsx("circle", {
                    cx: n / 2,
                    cy: n / 2,
                    r: s,
                    fill: "none",
                    stroke: t === "done" ? r.ok : o,
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    strokeDasharray: l,
                    strokeDashoffset: l * (1 - a),
                    style: {
                        transition: t === "down" ? "stroke-dashoffset .2s linear, stroke .3s" : "stroke .3s",
                        filter: t !== "idle" ? `drop-shadow(0 0 8px ${t === "done" ? r.ok : o}66)` : "none"
                    }
                })]
            }), i.jsx("span", {
                className: t === "land" ? "landPop" : t === "chute" ? "chuteIn" : void 0,
                style: {
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                },
                children: i.jsx(Th, {
                    phase: t === "down" ? "chute" : t,
                    tone: o
                })
            }), t === "land" && i.jsx("span", {
                className: "dustOut",
                style: {
                    position: "absolute",
                    left: "50%",
                    bottom: "18%",
                    width: n * .5,
                    height: n * .16,
                    marginLeft: -n * .25,
                    borderRadius: "50%",
                    border: `1.4px solid ${r.acc}`,
                    pointerEvents: "none"
                }
            })]
        })
    }
    , Mh = () => {
        const e = D()
            , t = Vt()
            , [n, r] = w.useState("idle")
            , [o, s] = w.useState(0)
            , l = w.useRef(null)
            , [a, c] = w.useState("")
            , [u, h] = w.useState(null)
            , [g, f] = w.useState(!1);
        w.useEffect(() => {
            He.get("/relay/status").then(h).catch(() => h({
                connected: !1
            }))
        }
            , []);
        const x = async () => {
            if (!a.trim()) {
                t({
                    kind: "err",
                    title: "Token kiriting"
                });
                return
            }
            f(!0);
            try {
                await He.post("/relay/register", {
                    token: a.trim()
                }),
                    W.ok(),
                    t({
                        kind: "ok",
                        title: "Qurilma bog'landi!"
                    }),
                    h({
                        connected: !0
                    }),
                    c("")
            } catch (b) {
                W.err(),
                    t({
                        kind: "err",
                        title: "Bog'lanmadi",
                        note: b.message
                    })
            } finally {
                f(!1)
            }
        }
            , y = () => {
                n !== "idle" && n !== "done" || (W.press(),
                    s(0),
                    r("chute"),
                    setTimeout(() => {
                        r("down");
                        const b = performance.now()
                            , p = 1900 + Math.random() * 500
                            , d = m => {
                                const v = Math.min(1, (m - b) / p)
                                    , k = v < .75 ? v / .75 * .82 : .82 + (v - .75) / .25 * .18;
                                s(k),
                                    v < 1 ? l.current = requestAnimationFrame(d) : (s(1),
                                        W.soft(),
                                        r("land"),
                                        setTimeout(() => {
                                            r("done"),
                                                W.ok(),
                                                t({
                                                    kind: "ok",
                                                    title: "Yuklandi",
                                                    note: ic,
                                                    ms: 2400
                                                })
                                        }
                                            , 460))
                            }
                            ;
                        l.current = requestAnimationFrame(d)
                    }
                        , 380))
            }
            ;
        w.useEffect(() => () => cancelAnimationFrame(l.current), []);
        const S = n === "idle" ? "Yuklab olish" : n === "chute" ? "Boshlanmoqda" : n === "down" ? `${Math.round(o * 100)}%` : n === "land" ? "Qo'nmoqda" : "Tayyor";
        return i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 20,
                maxWidth: 520,
                margin: "0 auto"
            },
            children: [i.jsxs("div", {
                style: {
                    textAlign: "center",
                    paddingTop: 6
                },
                children: [i.jsx("span", {
                    style: {
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        margin: "0 auto 14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: e.accSub,
                        border: `1px solid ${e.accBd}`
                    },
                    children: i.jsx(M.Send, {
                        s: 22,
                        c: e.acc
                    })
                }), i.jsx("h1", {
                    style: {
                        fontSize: 22,
                        fontWeight: 800,
                        letterSpacing: "-0.03em"
                    },
                    children: "SMS ulagich"
                }), i.jsx("p", {
                    style: {
                        fontSize: 13,
                        color: e.t3,
                        marginTop: 6,
                        lineHeight: 1.55,
                        maxWidth: 290,
                        margin: "6px auto 0"
                    },
                    children: "Bank yuborgan tasdiqlash kodini avtomatik ilib, PremoLux ga yetkazadi — hech narsa yozib o'tirish shart emas."
                })]
            }), i.jsxs("div", {
                style: {
                    ...ne(e, .05),
                    borderRadius: 20,
                    padding: "28px 20px 24px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16
                },
                children: [i.jsx("button", {
                    onClick: y,
                    disabled: n !== "idle" && n !== "done",
                    style: {
                        background: "none",
                        border: "none",
                        cursor: n === "idle" || n === "done" ? "pointer" : "default",
                        padding: 0,
                        WebkitTapHighlightColor: "transparent"
                    },
                    children: i.jsx(Eh, {
                        progress: o,
                        phase: n
                    })
                }), i.jsx("p", {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: n === "done" ? e.ok : e.t2,
                        letterSpacing: "-0.01em",
                        fontFamily: n === "down" ? "'SF Mono',monospace" : "inherit",
                        transition: "color .25s"
                    },
                    children: S
                }), i.jsxs("p", {
                    style: {
                        fontSize: 11,
                        color: e.t4,
                        fontFamily: "'SF Mono',monospace"
                    },
                    children: [ic, " · ", Ch]
                }), n === "done" && i.jsx("span", {
                    className: "eUp",
                    style: {
                        marginTop: 2
                    },
                    children: i.jsx("a", {
                        href: _h,
                        download: !0,
                        style: {
                            textDecoration: "none"
                        },
                        children: i.jsx(Z, {
                            v: "ghost",
                            sz: "sm",
                            children: "Qayta yuklash"
                        })
                    })
                })]
            }), i.jsxs("div", {
                children: [i.jsx("p", {
                    style: {
                        fontSize: 10,
                        fontWeight: 700,
                        color: e.t3,
                        letterSpacing: "0.13em",
                        textTransform: "uppercase",
                        marginBottom: 10,
                        paddingLeft: 3
                    },
                    children: "O'rnatish"
                }), i.jsx("div", {
                    style: {
                        ...ne(e, .04),
                        borderRadius: 16,
                        overflow: "hidden"
                    },
                    children: [["APK faylni oching", "Yuklab olingan faylga bosing"], ["Noma'lum manbadan o'rnatishga ruxsat bering", "Bir martalik tizim so'rovi"], ["SMS ruxsatini tasdiqlang", "Faqat bank xabarlarini o'qiydi"], ["Katta tugmani UZOQ BOSING", "Token ko'rinadi — nusxalang"], ["Tokenni pastga joylashtiring", "Qurilma hisobingizga bog'lanadi"]].map(([b, p], d, m) => i.jsxs("div", {
                        style: {
                            display: "flex",
                            gap: 12,
                            padding: "12px 14px",
                            borderBottom: d < m.length - 1 ? `1px solid ${e.b1}` : "none"
                        },
                        children: [i.jsx("span", {
                            style: {
                                width: 22,
                                height: 22,
                                borderRadius: "50%",
                                flexShrink: 0,
                                background: e.s2,
                                border: `1px solid ${e.b1}`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 10.5,
                                fontWeight: 700,
                                color: e.t2
                            },
                            children: d + 1
                        }), i.jsxs("div", {
                            children: [i.jsx("p", {
                                style: {
                                    fontSize: 13,
                                    fontWeight: 600
                                },
                                children: b
                            }), i.jsx("p", {
                                style: {
                                    fontSize: 11.5,
                                    color: e.t3,
                                    marginTop: 2
                                },
                                children: p
                            })]
                        })]
                    }, d))
                }), i.jsxs("div", {
                    style: {
                        ...ne(e, .05),
                        borderRadius: 16,
                        padding: "16px 16px 18px",
                        marginTop: 14
                    },
                    children: [i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            marginBottom: 10
                        },
                        children: [i.jsx("span", {
                            style: {
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                background: u != null && u.connected ? e.ok : e.err
                            }
                        }), i.jsx("p", {
                            style: {
                                fontSize: 13,
                                fontWeight: 700
                            },
                            children: u != null && u.connected ? "Qurilma bog'langan ✓" : "Qurilma hali bog'lanmagan"
                        })]
                    }), !(u != null && u.connected) && i.jsxs(i.Fragment, {
                        children: [i.jsxs("p", {
                            style: {
                                fontSize: 11.5,
                                color: e.t3,
                                lineHeight: 1.55,
                                marginBottom: 12
                            },
                            children: ["Android ilovada katta tugmani ", i.jsx("b", {
                                children: "UZOQ BOSING"
                            }), " — token ko'rinadi, uni nusxalab shu yerga joylashtiring:"]
                        }), i.jsxs("div", {
                            style: {
                                display: "flex",
                                gap: 8
                            },
                            children: [i.jsx("input", {
                                value: a,
                                onChange: b => c(b.target.value),
                                placeholder: "qurilma tokeni...",
                                style: {
                                    flex: 1,
                                    padding: "10px 12px",
                                    borderRadius: 10,
                                    fontSize: 12.5,
                                    fontFamily: "'SF Mono',monospace",
                                    background: e.s1,
                                    border: `1px solid ${e.b1}`,
                                    color: e.t1
                                }
                            }), i.jsx(Z, {
                                onClick: x,
                                disabled: g,
                                sz: "sm",
                                children: g ? "..." : "Bog'lash"
                            })]
                        })]
                    }), (u == null ? void 0 : u.connected) && (u == null ? void 0 : u.deviceModel) && i.jsx("p", {
                        style: {
                            fontSize: 11.5,
                            color: e.t3
                        },
                        children: u.deviceModel
                    })]
                })]
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    gap: 10,
                    padding: "12px 13px",
                    borderRadius: 13,
                    background: `${e.warn}12`,
                    border: `1px solid ${e.warn}30`
                },
                children: [i.jsx(M.Warn, {
                    s: 14,
                    c: e.warn
                }), i.jsx("p", {
                    style: {
                        fontSize: 11.5,
                        color: e.warn,
                        lineHeight: 1.55
                    },
                    children: "Faqat Android. Ilova bank SMS larini filtrlab yuboradi — boshqa xabarlarga tegmaydi. O'rnatishdan oldin mijozga tushuntiring."
                })]
            })]
        })
    }
    , Hs = (e = new Date) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`
    , Lh = ["Yak", "Du", "Se", "Cho", "Pay", "Ju", "Sha"]
    , $h = ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"]
    , Fh = ({ data: e, labels: t, tone: n, unit: r = "", kind: o = "line" }) => {
        const s = D()
            , [l, a] = w.useState(null)
            , c = 320
            , u = 150
            , h = 6
            , g = 6
            , f = 14
            , x = 22
            , y = Math.max(...e, 1)
            , S = c - h - g
            , b = u - f - x
            , p = C => h + (e.length === 1 ? S / 2 : C / (e.length - 1) * S)
            , d = C => f + b - C / y * b
            , m = e.map((C, _) => `${_ ? "L" : "M"}${p(_).toFixed(1)} ${d(C).toFixed(1)}`).join(" ")
            , v = `${m} L${p(e.length - 1).toFixed(1)} ${f + b} L${p(0).toFixed(1)} ${f + b} Z`
            , k = "g" + o + e.length
            , j = e.length > 14 ? Math.ceil(e.length / 7) : 1;
        return i.jsxs("div", {
            style: {
                position: "relative"
            },
            children: [i.jsxs("svg", {
                viewBox: `0 0 ${c} ${u}`,
                style: {
                    width: "100%",
                    display: "block",
                    overflow: "visible"
                },
                children: [i.jsx("defs", {
                    children: i.jsxs("linearGradient", {
                        id: k,
                        x1: "0",
                        y1: "0",
                        x2: "0",
                        y2: "1",
                        children: [i.jsx("stop", {
                            offset: "0",
                            stopColor: n,
                            stopOpacity: "0.34"
                        }), i.jsx("stop", {
                            offset: "0.7",
                            stopColor: n,
                            stopOpacity: "0.06"
                        }), i.jsx("stop", {
                            offset: "1",
                            stopColor: n,
                            stopOpacity: "0"
                        })]
                    })
                }), [0, .5, 1].map((C, _) => i.jsx("line", {
                    className: "gridIn",
                    style: {
                        animationDelay: `${_ * .06}s`
                    },
                    x1: h,
                    x2: c - g,
                    y1: f + b * C,
                    y2: f + b * C,
                    stroke: s.b1,
                    strokeWidth: "1",
                    strokeDasharray: C === 1 ? "0" : "3 5"
                }, _)), o === "bar" ? e.map((C, _) => {
                    const F = Math.max(3, S / e.length * .56)
                        , T = p(_) - F / 2
                        , z = Math.max(2, C / y * b)
                        , R = l === _;
                    return i.jsx("rect", {
                        className: "rise",
                        onClick: () => {
                            W.tap(),
                                a(R ? null : _)
                        }
                        ,
                        style: {
                            animationDelay: `${_ * .03}s`,
                            cursor: "pointer"
                        },
                        x: T,
                        y: f + b - z,
                        width: F,
                        height: z,
                        rx: Math.min(4, F / 2),
                        fill: n,
                        opacity: R ? 1 : .62
                    }, _)
                }
                ) : i.jsxs(i.Fragment, {
                    children: [i.jsx("path", {
                        className: "rise",
                        style: {
                            animationDelay: ".1s"
                        },
                        d: v,
                        fill: `url(#${k})`
                    }), i.jsx("path", {
                        className: "draw2",
                        d: m,
                        fill: "none",
                        stroke: n,
                        strokeWidth: "2.4",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        pathLength: "1",
                        style: {
                            filter: `drop-shadow(0 3px 10px ${n}55)`
                        }
                    }), e.map((C, _) => {
                        const F = l === _
                            , T = _ === e.length - 1;
                        return !F && !T && e.length > 16 ? null : i.jsx("circle", {
                            className: "dotPop",
                            onClick: () => {
                                W.tap(),
                                    a(F ? null : _)
                            }
                            ,
                            style: {
                                animationDelay: `${.9 + _ * .02}s`,
                                cursor: "pointer"
                            },
                            cx: p(_),
                            cy: d(C),
                            r: F ? 5 : T ? 4.5 : 3,
                            fill: s.bg,
                            stroke: n,
                            strokeWidth: F ? 3 : 2.2
                        }, _)
                    }
                    )]
                }), l != null && i.jsx("line", {
                    x1: p(l),
                    x2: p(l),
                    y1: f,
                    y2: f + b,
                    stroke: n,
                    strokeWidth: "1",
                    strokeDasharray: "3 4",
                    opacity: ".5"
                }), t.map((C, _) => (_ % j === 0 || _ === t.length - 1) && i.jsx("text", {
                    x: p(_),
                    y: u - 6,
                    textAnchor: "middle",
                    fill: l === _ ? n : s.t4,
                    fontSize: "9",
                    fontFamily: "'SF Mono',monospace",
                    fontWeight: l === _ ? 700 : 400,
                    children: C
                }, _))]
            }), l != null && i.jsxs("div", {
                className: "pop",
                style: {
                    position: "absolute",
                    top: 0,
                    left: `${p(l) / c * 100}%`,
                    transform: "translate(-50%,-6px)",
                    padding: "5px 10px",
                    borderRadius: 9,
                    whiteSpace: "nowrap",
                    pointerEvents: "none",
                    background: s.bg2,
                    border: `1px solid ${n}55`,
                    boxShadow: "0 6px 20px rgba(0,0,0,.4)"
                },
                children: [i.jsx("span", {
                    style: {
                        fontFamily: "'SF Mono',monospace",
                        fontSize: 12.5,
                        fontWeight: 800,
                        color: n
                    },
                    children: e[l]
                }), i.jsxs("span", {
                    style: {
                        fontSize: 10.5,
                        color: s.t3,
                        marginLeft: 5
                    },
                    children: [t[l], r]
                })]
            })]
        })
    }
    , Ph = ({ name: e, value: t, total: n, tone: r, i: o }) => {
        const s = D()
            , l = n ? Math.round(t / n * 100) : 0;
        return i.jsxs("div", {
            style: {
                display: "flex",
                alignItems: "center",
                gap: 11
            },
            children: [i.jsx("span", {
                style: {
                    width: 88,
                    fontSize: 12,
                    color: s.t2,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                },
                children: e
            }), i.jsx("span", {
                style: {
                    flex: 1,
                    height: 8,
                    borderRadius: 4,
                    background: s.b1,
                    overflow: "hidden"
                },
                children: i.jsx("span", {
                    className: "barGrow",
                    style: {
                        display: "block",
                        height: "100%",
                        borderRadius: 4,
                        width: `${l}%`,
                        background: r,
                        animationDelay: `${o * .07}s`
                    }
                })
            }), i.jsx("span", {
                style: {
                    width: 52,
                    textAlign: "right",
                    fontFamily: "'SF Mono',monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    color: s.t1
                },
                children: t
            }), i.jsxs("span", {
                style: {
                    width: 32,
                    textAlign: "right",
                    fontSize: 10.5,
                    color: s.t3
                },
                children: [l, "%"]
            })]
        })
    }
    , Rh = () => {
        const e = D()
            , { hist: t, partners: n, workers: r, role: o } = mn()
            , [s, l] = w.useState("day")
            , a = t.find(d => d.d === Hs()) || {
                d: Hs(),
                n: 0,
                h: Array(24).fill(0)
            }
            , c = d => t.slice(-d)
            , u = (() => {
                var m;
                if (s === "day")
                    return {
                        data: a.h.slice(6),
                        labels: a.h.slice(6).map((k, j) => String(6 + j).padStart(2, "0")),
                        kind: "bar",
                        unit: ":00",
                        total: a.n,
                        prev: ((m = t[t.length - 2]) == null ? void 0 : m.n) || 0,
                        label: "Bugun",
                        sub: "soat kesimida"
                    };
                if (s === "week") {
                    const v = c(7);
                    return {
                        data: v.map(k => k.n),
                        labels: v.map(k => Lh[new Date(k.d + "T00:00").getDay()]),
                        kind: "line",
                        unit: "",
                        total: v.reduce((k, j) => k + j.n, 0),
                        prev: t.slice(-14, -7).reduce((k, j) => k + j.n, 0),
                        label: "Bu hafta",
                        sub: "7 kun"
                    }
                }
                const d = c(30);
                return {
                    data: d.map(v => v.n),
                    labels: d.map(v => {
                        const k = new Date(v.d + "T00:00");
                        return String(k.getDate())
                    }
                    ),
                    kind: "line",
                    unit: "-kun",
                    total: d.reduce((v, k) => v + k.n, 0),
                    prev: t.slice(-60, -30).reduce((v, k) => v + k.n, 0),
                    label: "Bu oy",
                    sub: "30 kun"
                }
            }
            )()
            , h = u.prev ? Math.round((u.total - u.prev) / u.prev * 100) : u.total ? 100 : 0
            , g = h >= 0
            , f = u.data.length ? Math.round(u.total / (s === "day" ? 1 : u.data.length)) : 0
            , x = Math.max(...u.data, 0)
            , y = e.acc
            , S = (() => {
                const d = s === "day" ? 1 : s === "week" ? 7 : 30
                    , m = n.map(k => {
                        const j = (k.today || 0) + (k.history || []).slice(0, d - 1).reduce((_, F) => _ + F.n, 0)
                            , C = r.filter(_ => _.parent === k.id).reduce((_, F) => _ + (F.today || 0) + (s === "day" ? 0 : (F.week || []).slice(0, d - 1).reduce((T, z) => T + z, 0)), 0);
                        return {
                            name: k.name,
                            value: j + C
                        }
                    }
                    )
                    , v = r.filter(k => k.parent === "owner").reduce((k, j) => k + (j.today || 0) + (s === "day" ? 0 : (j.week || []).slice(0, d - 1).reduce((C, _) => C + _, 0)), 0);
                return m.unshift({
                    name: "O'z ishchilarim",
                    value: v
                }),
                    m.filter(k => k.value > 0).sort((k, j) => j.value - k.value)
            }
            )()
            , b = S.reduce((d, m) => d + m.value, 0)
            , p = a.h.indexOf(Math.max(...a.h));
        return i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 18,
                maxWidth: 680
            },
            children: [i.jsxs("div", {
                children: [i.jsx("h1", {
                    style: {
                        fontSize: 24,
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1
                    },
                    children: "Hisobot"
                }), i.jsx("p", {
                    style: {
                        fontSize: 13,
                        color: e.t3,
                        marginTop: 3
                    },
                    children: "Olingan premiumlar statistikasi"
                })]
            }), i.jsx("div", {
                style: {
                    display: "flex",
                    gap: 4,
                    padding: 4,
                    borderRadius: 14,
                    background: e.s1,
                    border: `1px solid ${e.b1}`
                },
                children: [{
                    v: "day",
                    l: "Kun"
                }, {
                    v: "week",
                    l: "Hafta"
                }, {
                    v: "month",
                    l: "Oy"
                }].map(d => {
                    const m = s === d.v;
                    return i.jsx("button", {
                        onClick: () => {
                            W.select(),
                                l(d.v)
                        }
                        ,
                        style: {
                            flex: 1,
                            padding: "9px 10px",
                            borderRadius: 10,
                            cursor: "pointer",
                            fontFamily: "inherit",
                            fontSize: 13,
                            fontWeight: m ? 700 : 500,
                            background: m ? e.s3 : "transparent",
                            border: `1px solid ${m ? e.b2 : "transparent"}`,
                            color: m ? e.t1 : e.t3,
                            transition: "all .18s cubic-bezier(.2,0,0,1)"
                        },
                        children: d.l
                    }, d.v)
                }
                )
            }), i.jsxs("div", {
                className: "heroIn",
                style: {
                    ...ne(e, .05),
                    borderRadius: 20,
                    padding: "18px 17px 12px",
                    position: "relative",
                    overflow: "hidden"
                },
                children: [i.jsx("span", {
                    className: "glowPulse",
                    style: {
                        position: "absolute",
                        top: -40,
                        left: "20%",
                        width: "60%",
                        height: 110,
                        borderRadius: "50%",
                        background: `radial-gradient(ellipse, ${y}44 0%, transparent 70%)`,
                        pointerEvents: "none",
                        filter: "blur(24px)"
                    }
                }), i.jsxs("div", {
                    style: {
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 12,
                        marginBottom: 14,
                        position: "relative"
                    },
                    children: [i.jsxs("div", {
                        children: [i.jsxs("p", {
                            style: {
                                fontSize: 9.5,
                                fontWeight: 700,
                                color: e.t3,
                                letterSpacing: "0.13em",
                                textTransform: "uppercase",
                                marginBottom: 7
                            },
                            children: [u.label, " · ", u.sub]
                        }), i.jsx("p", {
                            style: {
                                fontSize: 44,
                                fontWeight: 800,
                                fontFamily: "'SF Mono',monospace",
                                letterSpacing: "-0.045em",
                                lineHeight: .9
                            },
                            children: i.jsx(Qn, {
                                value: u.total
                            })
                        }), i.jsx("p", {
                            style: {
                                fontSize: 11.5,
                                color: e.t3,
                                marginTop: 6
                            },
                            children: "premium olingan"
                        })]
                    }), i.jsxs("span", {
                        style: {
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            padding: "5px 10px",
                            borderRadius: 999,
                            flexShrink: 0,
                            background: g ? `${e.ok}1a` : `${e.err}1a`,
                            border: `1px solid ${g ? e.ok + "3d" : e.err + "3d"}`
                        },
                        children: [i.jsx(M.Trend, {
                            s: 13,
                            c: g ? e.ok : e.err,
                            down: !g
                        }), i.jsxs("span", {
                            style: {
                                fontFamily: "'SF Mono',monospace",
                                fontSize: 12.5,
                                fontWeight: 800,
                                color: g ? e.ok : e.err
                            },
                            children: [g ? "+" : "", h, "%"]
                        })]
                    })]
                }), i.jsx(Fh, {
                    data: u.data,
                    labels: u.labels,
                    tone: y,
                    unit: u.unit,
                    kind: u.kind
                })]
            }, s), i.jsxs("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 9
                },
                children: [i.jsx(be, {
                    label: s === "day" ? "Eng gavjum" : "O'rtacha",
                    value: s === "day" ? `${String(p).padStart(2, "0")}:00` : String(f)
                }), i.jsx(be, {
                    label: "Eng yaxshi",
                    value: String(x),
                    color: e.acc
                }), i.jsx(be, {
                    label: "O'tgan davr",
                    value: String(u.prev),
                    color: e.t2
                })]
            }), S.length > 0 && i.jsxs("div", {
                style: {
                    ...ne(e, .04),
                    borderRadius: 16,
                    padding: "15px 16px"
                },
                children: [i.jsx("p", {
                    style: {
                        fontSize: 9.5,
                        fontWeight: 700,
                        color: e.t3,
                        letterSpacing: "0.13em",
                        textTransform: "uppercase",
                        marginBottom: 14
                    },
                    children: "Kim qancha oldi"
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 11
                    },
                    children: S.map((d, m) => i.jsx(Ph, {
                        name: d.name,
                        value: d.value,
                        total: b,
                        tone: m === 0 ? y : e.b3,
                        i: m
                    }, d.name))
                })]
            }), i.jsxs("div", {
                style: {
                    ...ne(e, .04),
                    borderRadius: 16,
                    padding: "15px 16px"
                },
                children: [i.jsx("p", {
                    style: {
                        fontSize: 9.5,
                        fontWeight: 700,
                        color: e.t3,
                        letterSpacing: "0.13em",
                        textTransform: "uppercase",
                        marginBottom: 13
                    },
                    children: "Oylar kesimida"
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        alignItems: "flex-end",
                        gap: 9,
                        height: 88
                    },
                    children: (() => {
                        const d = {};
                        t.forEach(k => {
                            const C = new Date(k.d + "T00:00").getMonth();
                            d[C] = (d[C] || 0) + k.n
                        }
                        );
                        const m = Object.keys(d).map(Number)
                            , v = Math.max(...Object.values(d), 1);
                        return m.map((k, j) => {
                            const C = k === new Date().getMonth();
                            return i.jsxs("span", {
                                style: {
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 6
                                },
                                children: [i.jsx("span", {
                                    style: {
                                        fontFamily: "'SF Mono',monospace",
                                        fontSize: 11,
                                        fontWeight: 700,
                                        color: C ? y : e.t3
                                    },
                                    children: d[k]
                                }), i.jsx("span", {
                                    className: "rise",
                                    style: {
                                        width: "100%",
                                        maxWidth: 44,
                                        borderRadius: 7,
                                        height: `${Math.max(6, d[k] / v * 54)}px`,
                                        background: C ? y : e.b2,
                                        animationDelay: `${j * .08}s`,
                                        boxShadow: C ? `0 3px 14px ${y}44` : "none"
                                    }
                                }), i.jsx("span", {
                                    style: {
                                        fontSize: 10,
                                        color: C ? y : e.t4,
                                        fontWeight: C ? 700 : 400
                                    },
                                    children: $h[k]
                                })]
                            }, k)
                        }
                        )
                    }
                    )()
                })]
            })]
        })
    }
    , Nh = [{
        id: "premium",
        lbl: "Premium",
        I: M.Star
    }, {
        id: "bots",
        lbl: "Botlar",
        I: M.Bot
    }, {
        id: "cards",
        lbl: "Kartalar",
        I: M.Card
    }, {
        id: "team",
        lbl: "Jamoa",
        I: M.Team
    }, {
        id: "stats",
        lbl: "Hisobot",
        I: M.Chart
    }]
    , Wh = ({ size: e = 38, active: t, onClick: n }) => {
        var c, u;
        const r = D()
            , o = typeof window < "u" ? (c = window.Telegram) == null ? void 0 : c.WebApp : null
            , s = (u = o == null ? void 0 : o.initDataUnsafe) == null ? void 0 : u.user
            , l = s == null ? void 0 : s.photo_url
            , a = (s == null ? void 0 : s.first_name) || "A";
        return i.jsx("button", {
            onClick: n,
            "aria-label": "Profil",
            style: {
                width: e,
                height: e,
                borderRadius: "50%",
                flexShrink: 0,
                border: `2px solid ${t ? r.acc : r.b2}`,
                cursor: "pointer",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: r.s2,
                padding: 0,
                transition: "border-color .2s",
                boxShadow: t ? `0 0 0 3px ${r.accSub}` : "none"
            },
            children: l ? i.jsx("img", {
                src: l,
                width: e,
                height: e,
                alt: "",
                style: {
                    display: "block",
                    objectFit: "cover"
                }
            }) : i.jsx("span", {
                style: {
                    fontSize: 14,
                    fontWeight: 700,
                    color: r.t2,
                    fontFamily: "inherit"
                },
                children: a.slice(0, 1).toUpperCase()
            })
        })
    }
    , Bh = ({ page: e, setPage: t }) => {
        const n = D()
            , { role: r } = mn()
            , o = Nh.filter(g => r === "worker" ? g.id === "premium" || g.id === "cards" || g.id === "stats" : !0)
            , s = w.useRef(null)
            , l = w.useRef({})
            , [a, c] = w.useState(null)
            , u = w.useRef(null);
        w.useEffect(() => {
            const g = l.current[e]
                , f = s.current;
            if (!g || !f) {
                c(null);
                return
            }
            const x = g.getBoundingClientRect()
                , y = f.getBoundingClientRect();
            c({
                x: x.left - y.left,
                w: x.width
            }),
                u.current = e
        }
            , [e, r]);
        const h = u.current === null;
        return i.jsx("nav", {
            style: {
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
                padding: "0 10px calc(20px + env(safe-area-inset-bottom,0px))",
                pointerEvents: "none",
                background: `linear-gradient(to top, ${n.bg}f2 0%, ${n.bg}88 58%, transparent 100%)`
            },
            children: i.jsxs("div", {
                ref: s,
                style: {
                    ...ne(n, .08, 56),
                    background: n.nav,
                    borderRadius: 26,
                    padding: "7px 8px",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    width: "100%",
                    maxWidth: 520,
                    pointerEvents: "all",
                    position: "relative",
                    boxShadow: n.id === "light" ? "0 2px 8px rgba(16,19,26,0.08), 0 14px 40px rgba(16,19,26,0.16)" : `inset 0 1px 0 ${n.b2}, 0 -4px 40px rgba(0,0,0,0.6), 0 10px 44px rgba(0,0,0,0.55)`
                },
                children: [a && i.jsx("span", {
                    style: {
                        position: "absolute",
                        top: 7,
                        bottom: 7,
                        left: 0,
                        width: a.w,
                        transform: `translateX(${a.x}px)`,
                        borderRadius: 19,
                        background: n.accSub,
                        border: `1px solid ${n.accBd}`,
                        boxShadow: `inset 0 1px 0 ${n.b2}`,
                        transition: h ? "none" : "transform .42s cubic-bezier(.32,1.22,.36,1), width .42s cubic-bezier(.32,1.22,.36,1)",
                        pointerEvents: "none",
                        zIndex: 0
                    }
                }), o.map(({ id: g, lbl: f, I: x }) => {
                    const y = e === g;
                    return i.jsxs("button", {
                        ref: S => {
                            S && (l.current[g] = S)
                        }
                        ,
                        onClick: () => {
                            W.select(),
                                t(g)
                        }
                        ,
                        style: {
                            flex: 1,
                            minWidth: 0,
                            position: "relative",
                            zIndex: 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 4,
                            padding: "10px 4px",
                            borderRadius: 19,
                            fontFamily: "inherit",
                            border: "none",
                            cursor: "pointer",
                            background: "transparent",
                            WebkitTapHighlightColor: "transparent",
                            touchAction: "manipulation"
                        },
                        children: [i.jsx(x, {
                            s: 22,
                            c: y ? n.acc : n.t3
                        }), i.jsx("span", {
                            style: {
                                fontSize: 10.5,
                                fontWeight: y ? 700 : 500,
                                color: y ? n.acc : n.t3,
                                letterSpacing: "-0.01em",
                                transition: "color .22s",
                                whiteSpace: "nowrap"
                            },
                            children: f
                        })]
                    }, g)
                }
                ), i.jsx("div", {
                    style: {
                        width: 1,
                        height: 26,
                        background: n.b1,
                        margin: "0 4px",
                        flexShrink: 0
                    }
                }), i.jsx(Wh, {
                    size: 40,
                    active: e === "profile",
                    onClick: () => {
                        W.select(),
                            t("profile")
                    }
                })]
            })
        })
    }
    , Dh = ({ account: e, onChange: t }) => {
        const n = D()
            , r = Vt()
            , [o, s] = w.useState(e ? "done" : "phone")
            , [l, a] = w.useState(e || "")
            , [c, u] = w.useState("")
            , [h, g] = w.useState("")
            , [f, x] = w.useState(!1)
            , [y, S] = w.useState("")
            , [b, p] = w.useState(!1)
            , d = {
                phone: 0,
                otp: 1,
                pass: 2,
                done: 3
            }[o] ?? 0
            , m = async (F, T, z) => {
                S(""),
                    x(!0);
                try {
                    const R = await He.post(F, T);
                    z(R)
                } catch (R) {
                    W.err(),
                        S(R.message || "Xatolik yuz berdi")
                } finally {
                    x(!1)
                }
            }
            , v = () => l.match(/^\+\d{9,15}$/) ? m("/auth/send-code", {
                phone: l
            }, () => s("otp")) : S("Format: +998901234567")
            , k = () => c.length < 5 ? S("5 xonali kod kiriting") : m("/auth/verify-code", {
                phone: l,
                code: c
            }, F => {
                F != null && F.needPassword ? (p(!0),
                    s("pass"),
                    W.warn()) : (s("done"),
                        t(l),
                        W.ok(),
                        r({
                            kind: "ok",
                            title: "Hisob ulandi",
                            note: l
                        }))
            }
            )
            , j = () => h ? m("/auth/verify-2fa", {
                phone: l,
                pass: h
            }, () => {
                s("done"),
                    t(l),
                    W.ok(),
                    r({
                        kind: "ok",
                        title: "Hisob ulandi",
                        note: l
                    })
            }
            ) : S("Parol kiriting")
            , C = () => {
                s("phone"),
                    a(""),
                    u(""),
                    g(""),
                    S(""),
                    p(!1),
                    t("")
            }
            ;
        if (o === "done")
            return i.jsxs("div", {
                style: {
                    ...ne(n, .05),
                    borderRadius: 13,
                    padding: "13px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 13
                },
                children: [i.jsx("div", {
                    style: {
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: "rgba(52,199,89,0.12)",
                        border: "1px solid rgba(52,199,89,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                    },
                    children: i.jsx(M.Check, {
                        s: 16,
                        c: n.ok
                    })
                }), i.jsxs("div", {
                    style: {
                        flex: 1
                    },
                    children: [i.jsx("p", {
                        style: {
                            fontWeight: 600,
                            fontSize: 13,
                            fontFamily: "'SF Mono','Fira Code',monospace",
                            letterSpacing: "0.3px"
                        },
                        children: l
                    }), i.jsxs("div", {
                        style: {
                            display: "flex",
                            gap: 5,
                            marginTop: 5
                        },
                        children: [i.jsx(Yt, {
                            v: "ok",
                            children: "Ulandi"
                        }), b && i.jsx(Yt, {
                            v: "warn",
                            children: "2FA"
                        })]
                    })]
                }), i.jsx(Z, {
                    v: "ghost",
                    sz: "sm",
                    onClick: C,
                    children: "Uzish"
                })]
            });
        const _ = ["Raqam", "Kod", "2FA"];
        return i.jsxs("div", {
            style: {
                ...ne(n, .04),
                borderRadius: 13,
                overflow: "hidden"
            },
            children: [i.jsx("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    padding: "12px 16px",
                    borderBottom: `1px solid ${n.b1}`
                },
                children: _.map((F, T) => {
                    const z = d > T
                        , R = d === T;
                    return i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            flex: T < 2 ? 1 : "auto"
                        },
                        children: [i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: [i.jsx("div", {
                                style: {
                                    width: 20,
                                    height: 20,
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 10,
                                    fontWeight: 700,
                                    flexShrink: 0,
                                    transition: "all .25s",
                                    background: z ? n.ok : R ? n.acc : "transparent",
                                    border: `1.5px solid ${z ? n.ok : R ? n.acc : n.b2}`,
                                    color: z || R ? n.accTxt : n.t3
                                },
                                children: z ? i.jsx(M.Check, {
                                    s: 10,
                                    c: n.accTxt
                                }) : T + 1
                            }), i.jsx("span", {
                                style: {
                                    fontSize: 11,
                                    fontWeight: R ? 600 : 400,
                                    color: z ? n.ok : R ? n.t1 : n.t3
                                },
                                children: F
                            })]
                        }), T < 2 && i.jsx("div", {
                            style: {
                                flex: 1,
                                height: 1,
                                margin: "0 8px",
                                background: z ? n.ok : n.b1,
                                transition: "background .3s"
                            }
                        })]
                    }, T)
                }
                )
            }), i.jsxs("div", {
                style: {
                    padding: 16
                },
                children: [o === "phone" && i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 10
                    },
                    children: [i.jsx("p", {
                        style: {
                            fontSize: 12,
                            color: n.t3
                        },
                        children: "Telegram hisobingizga kirish kodini yuboramiz"
                    }), i.jsxs("div", {
                        style: {
                            display: "flex",
                            gap: 9
                        },
                        children: [i.jsx("input", {
                            value: l,
                            onChange: F => a(F.target.value),
                            placeholder: "+998 90 123 45 67",
                            inputMode: "tel",
                            onKeyDown: F => F.key === "Enter" && !f && v(),
                            style: {
                                fontFamily: "'SF Mono','Fira Code',monospace",
                                fontSize: 16,
                                letterSpacing: "0.4px"
                            }
                        }), i.jsx(Z, {
                            onClick: v,
                            disabled: f,
                            style: {
                                whiteSpace: "nowrap",
                                minWidth: 120
                            },
                            children: f ? i.jsxs(i.Fragment, {
                                children: [i.jsx(M.Spin, {
                                    s: 12
                                }), "Yuborilmoqda"]
                            }) : "Kod yuborish"
                        })]
                    }), i.jsx(Ot, {
                        msg: y
                    })]
                }), o === "otp" && i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 12
                    },
                    children: [i.jsxs("div", {
                        style: {
                            ...ne(n, .05),
                            borderRadius: 9,
                            padding: "9px 13px",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            border: "1px solid rgba(52,199,89,0.18)"
                        },
                        children: [i.jsx(M.Sig, {
                            s: 13,
                            c: n.ok
                        }), i.jsxs("span", {
                            style: {
                                fontSize: 12,
                                color: n.t2
                            },
                            children: [i.jsx("span", {
                                style: {
                                    fontFamily: "monospace",
                                    color: n.t1,
                                    fontWeight: 600
                                },
                                children: l
                            }), " ga kod yuborildi"]
                        })]
                    }), i.jsxs("div", {
                        children: [i.jsx(dt, {
                            children: "Tasdiqlash kodi"
                        }), i.jsx(rh, {
                            value: c,
                            onChange: u,
                            onDone: k,
                            autoFocus: !0
                        }), i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 9,
                                marginTop: 11
                            },
                            children: [i.jsx("p", {
                                style: {
                                    flex: 1,
                                    fontSize: 11,
                                    color: n.t4
                                },
                                children: "Demo: istalgan 5 raqam"
                            }), i.jsx(Z, {
                                onClick: k,
                                disabled: f || c.length < 5,
                                style: {
                                    whiteSpace: "nowrap",
                                    minWidth: 118
                                },
                                children: f ? i.jsxs(i.Fragment, {
                                    children: [i.jsx(M.Spin, {
                                        s: 12
                                    }), "..."]
                                }) : i.jsxs(i.Fragment, {
                                    children: [i.jsx(M.Check, {}), "Tasdiqlash"]
                                })
                            })]
                        })]
                    }), i.jsx(Ot, {
                        msg: y
                    }), i.jsx("div", {
                        style: {
                            display: "flex",
                            gap: 16
                        },
                        children: ["Qayta yuborish", "Raqamni o'zgartirish"].map((F, T) => i.jsx("button", {
                            onClick: T === 0 ? v : () => {
                                s("phone"),
                                    u(""),
                                    S("")
                            }
                            ,
                            style: {
                                background: "none",
                                border: "none",
                                color: n.t3,
                                fontSize: 11,
                                cursor: "pointer",
                                fontFamily: "inherit",
                                textDecoration: "underline"
                            },
                            children: F
                        }, T))
                    })]
                }), o === "pass" && i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 10
                    },
                    children: [i.jsxs("div", {
                        style: {
                            ...ne(n, .05),
                            borderRadius: 9,
                            padding: "9px 13px",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            border: "1px solid rgba(255,69,58,0.18)"
                        },
                        children: [i.jsx(M.Lock, {
                            s: 13,
                            c: n.err
                        }), i.jsxs("span", {
                            style: {
                                fontSize: 12,
                                color: n.t2
                            },
                            children: ["Hisobda ", i.jsx("b", {
                                style: {
                                    color: n.t1
                                },
                                children: "ikki bosqichli himoya"
                            }), " yoqilgan"]
                        })]
                    }), i.jsxs("div", {
                        children: [i.jsx(dt, {
                            children: "2FA Parol"
                        }), i.jsxs("div", {
                            style: {
                                display: "flex",
                                gap: 9
                            },
                            children: [i.jsx("input", {
                                type: "password",
                                value: h,
                                onChange: F => g(F.target.value),
                                placeholder: "Parolni kiriting",
                                autoFocus: !0,
                                onKeyDown: F => F.key === "Enter" && !f && j()
                            }), i.jsx(Z, {
                                onClick: j,
                                disabled: f,
                                children: f ? i.jsxs(i.Fragment, {
                                    children: [i.jsx(M.Spin, {
                                        s: 12
                                    }), "..."]
                                }) : "Kirish"
                            })]
                        })]
                    }), i.jsx(Ot, {
                        msg: y
                    })]
                })]
            })]
        })
    }
    , Ah = ({ bot: e, idx: t, onChange: n }) => {
        const r = D()
            , o = Vt()
            , [s, l] = w.useState("")
            , [a, c] = w.useState(!1)
            , [u, h] = w.useState("")
            , g = e.connected ? e.active / e.maxLogins : 0
            , [f, x] = w.useState(!1)
            , y = async () => {
                if (!s.startsWith("@")) {
                    W.err(),
                        h("@ bilan boshlang");
                    return
                }
                x(!0),
                    h("");
                try {
                    await He.post("/bots/connect", {
                        slot: t + 1,
                        username: s,
                        maxLogins: e.maxLogins || 15
                    }),
                        n({
                            ...e,
                            username: s,
                            connected: !0,
                            active: 0
                        }),
                        W.ok(),
                        o({
                            kind: "ok",
                            title: "Bot ulandi",
                            note: s
                        }),
                        l(""),
                        c(!1)
                } catch (b) {
                    W.err(),
                        h(b.message || "Ulanmadi")
                } finally {
                    x(!1)
                }
            }
            , S = async () => {
                try {
                    await He.post(`/bots/${t + 1}/disconnect`, {})
                } catch { }
                n({
                    id: e.id,
                    username: "",
                    connected: !1,
                    active: 0,
                    maxLogins: 15,
                    online: !1
                })
            }
            ;
        return i.jsxs("div", {
            style: {
                ...ne(r, .04),
                borderRadius: 13,
                overflow: "hidden",
                border: `1px solid ${e.connected && e.online ? "rgba(52,199,89,0.15)" : r.b1}`
            },
            children: [i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 11,
                    padding: "12px 14px"
                },
                children: [i.jsx("div", {
                    style: {
                        width: 30,
                        height: 30,
                        borderRadius: 8,
                        flexShrink: 0,
                        background: e.connected ? r.accSub : r.s1,
                        border: `1px solid ${e.connected ? r.accBd : r.b1}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontWeight: 700,
                        color: e.connected ? r.acc : r.t3,
                        fontFamily: "monospace"
                    },
                    children: t + 1
                }), e.connected ? i.jsxs(i.Fragment, {
                    children: [i.jsxs("div", {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [i.jsx("p", {
                            style: {
                                fontWeight: 600,
                                fontSize: 13,
                                fontFamily: "monospace",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                            },
                            children: e.username
                        }), i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 7,
                                marginTop: 4
                            },
                            children: [i.jsx("div", {
                                style: {
                                    flex: 1,
                                    maxWidth: 100,
                                    height: 2,
                                    background: r.b1,
                                    borderRadius: 1
                                },
                                children: i.jsx("div", {
                                    style: {
                                        height: "100%",
                                        borderRadius: 1,
                                        width: `${g * 100}%`,
                                        background: g > .8 ? r.err : r.ok,
                                        transition: "width .4s"
                                    }
                                })
                            }), i.jsxs("span", {
                                style: {
                                    fontSize: 10,
                                    color: r.t3
                                },
                                children: [e.active, "/", e.maxLogins]
                            })]
                        })]
                    }), i.jsxs("div", {
                        style: {
                            display: "flex",
                            gap: 7,
                            alignItems: "center",
                            flexShrink: 0
                        },
                        children: [i.jsx("div", {
                            style: {
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                background: e.online ? r.ok : r.t3
                            }
                        }), i.jsx(Z, {
                            v: "ghost",
                            sz: "sm",
                            onClick: () => n({
                                ...e,
                                online: !e.online
                            }),
                            children: e.online ? "Stop" : "Start"
                        }), i.jsx(Z, {
                            v: "danger",
                            sz: "sm",
                            onClick: S,
                            children: i.jsx(M.Trash, {})
                        })]
                    })]
                }) : i.jsxs(i.Fragment, {
                    children: [i.jsx("span", {
                        style: {
                            flex: 1,
                            color: r.t3,
                            fontSize: 13
                        },
                        children: "Bo'sh slot"
                    }), i.jsx(Z, {
                        v: "outline",
                        sz: "sm",
                        onClick: () => c(!a),
                        children: a ? "Bekor" : i.jsxs(i.Fragment, {
                            children: [i.jsx(M.Plus, {}), "Ulash"]
                        })
                    })]
                })]
            }), a && !e.connected && i.jsxs("div", {
                style: {
                    padding: "11px 14px",
                    borderTop: `1px solid ${r.b1}`,
                    background: r.id === "light" ? "rgba(16,19,26,0.03)" : "rgba(0,0,0,0.2)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 7
                },
                children: [i.jsxs("div", {
                    style: {
                        display: "flex",
                        gap: 9
                    },
                    children: [i.jsx("input", {
                        value: s,
                        onChange: b => l(b.target.value),
                        placeholder: "@BotUsername",
                        autoFocus: !0,
                        onKeyDown: b => b.key === "Enter" && y()
                    }), i.jsx(Z, {
                        onClick: y,
                        style: {
                            whiteSpace: "nowrap"
                        },
                        children: "Ulash"
                    })]
                }), i.jsx(Ot, {
                    msg: u
                })]
            }), e.connected && i.jsxs("div", {
                style: {
                    padding: "8px 14px",
                    borderTop: `1px solid ${r.b1}`,
                    background: r.id === "light" ? "rgba(16,19,26,0.025)" : "rgba(0,0,0,0.15)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8
                },
                children: [i.jsx("span", {
                    style: {
                        fontSize: 10,
                        fontWeight: 600,
                        color: r.t3,
                        letterSpacing: "0.06em"
                    },
                    children: "MAX"
                }), [5, 10, 15].map(b => i.jsx("button", {
                    onClick: () => n({
                        ...e,
                        maxLogins: b
                    }),
                    style: {
                        padding: "2px 9px",
                        borderRadius: 6,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        fontSize: 10,
                        fontWeight: 600,
                        background: e.maxLogins === b ? r.accSub : "transparent",
                        border: `1px solid ${e.maxLogins === b ? r.accBd : r.b1}`,
                        color: e.maxLogins === b ? r.acc : r.t3,
                        transition: "all .15s"
                    },
                    children: b
                }, b))]
            })]
        })
    }
    , Oh = () => {
        const e = D()
            , t = Vt()
            , { account: n, setAccount: r, bots: o, setBots: s } = mn()
            , [l, a] = w.useState(!1)
            , c = o.filter(g => g.connected)
            , u = n && c.length > 0
            , h = (g, f) => s(x => {
                const y = [...x];
                return y[g] = f,
                    y
            }
            );
        return i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 22,
                maxWidth: 680
            },
            children: [i.jsxs("div", {
                style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 12
                },
                children: [i.jsxs("div", {
                    children: [i.jsx("h1", {
                        style: {
                            fontSize: 24,
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1
                        },
                        children: "Botlar"
                    }), i.jsx("p", {
                        style: {
                            fontSize: 13,
                            color: e.t3,
                            marginTop: 3
                        },
                        children: "Dostup hisob va raqam beruvchi botlar"
                    })]
                }), i.jsx(Yt, {
                    v: u ? "ok" : "warn",
                    children: u ? "Tayyor" : "Sozlash kerak"
                })]
            }), i.jsxs("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 9
                },
                children: [i.jsx(be, {
                    label: "Botlar",
                    value: `${c.length}/3`,
                    color: c.length ? e.acc : e.t3
                }), i.jsx(be, {
                    label: "Kapasite",
                    value: `${c.reduce((g, f) => g + f.maxLogins, 0)}`
                }), i.jsx(be, {
                    label: "Status",
                    value: u ? "Faol" : "Nofaol",
                    color: u ? e.ok : e.warn
                })]
            }), i.jsxs("div", {
                children: [i.jsx(Ja, {
                    icon: i.jsx(M.Lock, {
                        s: 14,
                        c: e.t2
                    }),
                    label: "Dostup hisob",
                    sub: "Userbot shu hisob orqali @PremiumBot ga kiradi"
                }), i.jsx(Dh, {
                    account: n,
                    onChange: r
                }), !n && i.jsxs("div", {
                    style: {
                        ...ne(e, .05),
                        borderRadius: 9,
                        padding: "9px 13px",
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        marginTop: 9,
                        border: "1px solid rgba(255,159,10,0.18)"
                    },
                    children: [i.jsx(M.Warn, {
                        s: 13,
                        c: e.warn
                    }), i.jsx("span", {
                        style: {
                            fontSize: 12,
                            color: e.warn
                        },
                        children: "Dostup hisob ulanmasa tizim ishlamaydi"
                    })]
                })]
            }), i.jsx(Za, {}), i.jsxs("div", {
                children: [i.jsx(Ja, {
                    icon: i.jsx(M.Bot, {
                        s: 14,
                        c: e.t2
                    }),
                    label: "Raqam beruvchi botlar",
                    sub: "Maksimal 3 ta bot"
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 7
                    },
                    children: o.map((g, f) => i.jsx(Ah, {
                        bot: g,
                        idx: f,
                        onChange: x => h(f, x)
                    }, g.id))
                })]
            }), i.jsx(Za, {}), i.jsxs("div", {
                style: {
                    ...ne(e, .04),
                    borderRadius: 13,
                    padding: "15px 17px"
                },
                children: [i.jsx("p", {
                    style: {
                        fontSize: 10,
                        fontWeight: 700,
                        color: e.t3,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        marginBottom: 13
                    },
                    children: "Ishlash tartibi"
                }), i.jsx("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 10
                    },
                    children: [["Dostup hisob", n || "—", "Telegram hisobiga kirish"], ["Bot", c.map(g => g.username).join(", ") || "—", "/GetNumber buyrug'i"], ["Mijoz", "Login", "Hisobga kirish"], ["@PremiumBot", "Karta", "Premium faollashtiriladi"]].map(([g, f, x], y) => i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 11
                        },
                        children: [i.jsx("div", {
                            style: {
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                flexShrink: 0,
                                marginTop: 1,
                                background: e.accSub,
                                border: `1px solid ${e.accBd}`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 10,
                                fontWeight: 700,
                                color: e.acc
                            },
                            children: y + 1
                        }), i.jsxs("div", {
                            children: [i.jsxs("p", {
                                style: {
                                    fontSize: 12,
                                    color: e.t2
                                },
                                children: [g, " — ", i.jsx("span", {
                                    style: {
                                        fontFamily: "monospace",
                                        fontWeight: 700,
                                        color: e.t1
                                    },
                                    children: f
                                })]
                            }), i.jsx("p", {
                                style: {
                                    fontSize: 11,
                                    color: e.t3
                                },
                                children: x
                            })]
                        })]
                    }, y))
                })]
            }), i.jsx(Z, {
                onClick: () => {
                    a(!0),
                        W.ok(),
                        t({
                            kind: "ok",
                            title: "Sozlama saqlandi",
                            note: `${c.length} bot · ${n}`
                        }),
                        setTimeout(() => a(!1), 2e3)
                }
                ,
                full: !0,
                sz: "lg",
                disabled: !u,
                children: l ? i.jsxs(i.Fragment, {
                    children: [i.jsx(M.Check, {}), "Saqlandi"]
                }) : "Saqlash"
            })]
        })
    }
    , fn = [{
        id: "kapital",
        name: "Kapitalbank",
        c: "#E5383B",
        domain: "kapitalbank.uz"
    }, {
        id: "uzcard",
        name: "Uzcard",
        c: "#3B82F6",
        domain: "uzcard.uz"
    }, {
        id: "humo",
        name: "Humo",
        c: "#22C55E",
        domain: "humocard.uz"
    }, {
        id: "payme",
        name: "Payme",
        c: "#0EA5E9",
        domain: "payme.uz"
    }, {
        id: "click",
        name: "Click",
        c: "#10B981",
        domain: "click.uz"
    }, {
        id: "hamkor",
        name: "Hamkorbank",
        c: "#F59E0B",
        domain: "hamkorbank.uz"
    }, {
        id: "ipoteka",
        name: "Ipoteka",
        c: "#8B5CF6",
        domain: "ipotekabank.uz"
    }, {
        id: "xalq",
        name: "Xalq banki",
        c: "#059669",
        domain: "xb.uz"
    }, {
        id: "tbc",
        name: "TBC Bank",
        c: "#0D9488",
        domain: "tbcbank.uz"
    }, {
        id: "anor",
        name: "Anorbank",
        c: "#DC2626",
        domain: "anorbank.uz"
    }, {
        id: "asaka",
        name: "Asakabank",
        c: "#B91C1C",
        domain: "asakabank.uz"
    }, {
        id: "agro",
        name: "Agrobank",
        c: "#16A34A",
        domain: "agrobank.uz"
    }, {
        id: "uzum",
        name: "Uzum Bank",
        c: "#9333EA",
        domain: "uzumbank.uz"
    }, {
        id: "milliy",
        name: "Milliy bank",
        c: "#B45309",
        domain: "nbu.uz"
    }, {
        id: "sqb",
        name: "SQB",
        c: "#1D4ED8",
        domain: "sqb.uz"
    }, {
        id: "ipak",
        name: "Ipak Yuli",
        c: "#15803D",
        domain: "ipakyulibank.uz"
    }, {
        id: "tez",
        name: "Tez",
        c: "#374151",
        domain: "tez.uz"
    }, {
        id: "myturon",
        name: "MyTuron",
        c: "#1E40AF",
        domain: "turonbank.uz"
    }, {
        id: "unired",
        name: "Unired",
        c: "#0EA5E9",
        domain: "unired.uz"
    }, {
        id: "alliance",
        name: "AlliancePay",
        c: "#7C3AED",
        domain: "aab.uz"
    }, {
        id: "ofb",
        name: "OFB",
        c: "#0891B2",
        domain: "ofb.uz"
    }, {
        id: "zoomrad",
        name: "Zoomrad",
        c: "#F97316",
        domain: "zoomrad.uz"
    }, {
        id: "monix",
        name: "Monix",
        c: "#6366F1",
        domain: "monix.uz"
    }, {
        id: "octo",
        name: "Octo",
        c: "#059669",
        domain: "octobank.uz"
    }, {
        id: "infin",
        name: "InfinBANK",
        c: "#0D9488",
        domain: "infinbank.uz"
    }]
    , qr = e => fn.find(t => t.id === e) || {
        id: "x",
        name: e || "Bank",
        c: "#888"
    }
    , kn = {}
    , An = ({ bid: e, n: t = 36 }) => {
        const n = D()
            , r = qr(e)
            , [o, s] = w.useState(kn[e] || null)
            , [l, a] = w.useState(!!kn[e])
            , [c, u] = w.useState(0);
        w.useEffect(() => {
            if (kn[e]) {
                s(kn[e]),
                    a(!0);
                return
            }
            let g = !1;
            if (r.domain) {
                const x = `https://www.google.com/s2/favicons?domain=${r.domain}&sz=128`
                    , y = new Image;
                y.onload = () => {
                    g || (kn[e] = x,
                        s(x),
                        a(!0))
                }
                    ,
                    y.onerror = () => {
                        g || f()
                    }
                    ,
                    y.src = x
            } else
                f();
            function f() {
                const x = setTimeout(() => {
                    g || a(!0)
                }
                    , 1800);
                fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(r.name + " uzbekistan")}&country=uz&entity=software&limit=3`).then(y => y.json()).then(y => {
                    var b, p;
                    if (clearTimeout(x),
                        g)
                        return;
                    const S = (p = (b = y.results) == null ? void 0 : b[0]) == null ? void 0 : p.artworkUrl512;
                    if (S) {
                        const d = S.replace("512x512", "64x64");
                        kn[e] = d,
                            s(d)
                    }
                    a(!0)
                }
                ).catch(() => {
                    clearTimeout(x),
                        g || a(!0)
                }
                )
            }
            return () => {
                g = !0
            }
        }
            , [e]);
        const h = t * .22;
        return l ? o ? i.jsx("span", {
            className: "iconIn",
            style: {
                width: t,
                height: t,
                borderRadius: h,
                overflow: "hidden",
                flexShrink: 0,
                display: "block"
            },
            children: i.jsx("img", {
                src: o,
                width: t,
                height: t,
                alt: "",
                style: {
                    display: "block"
                },
                onError: () => s(null)
            })
        }) : i.jsx("span", {
            className: "iconIn",
            style: {
                width: t,
                height: t,
                borderRadius: h,
                flexShrink: 0,
                background: `${r.c}18`,
                border: `1px solid ${r.c}2a`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: t * .26,
                fontWeight: 800,
                color: r.c
            },
            children: r.name.slice(0, 2).toUpperCase()
        }) : i.jsx("span", {
            style: {
                width: t,
                height: t,
                borderRadius: h,
                flexShrink: 0,
                display: "block",
                position: "relative",
                overflow: "hidden",
                background: n.s2,
                border: `1px solid ${n.b1}`
            },
            children: i.jsx("span", {
                className: "shine",
                style: {
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    width: "58%",
                    background: `linear-gradient(90deg, transparent, ${n.b2}, transparent)`
                }
            })
        })
    }
    , Hh = (e, t = 780) => {
        const [n, r] = w.useState(0)
            , o = w.useRef(0)
            , s = w.useRef(0);
        return w.useEffect(() => {
            const l = Number(e);
            if (!isFinite(l)) {
                r(e);
                return
            }
            const a = o.current
                , c = l
                , u = performance.now();
            if (a === c) {
                r(c);
                return
            }
            const h = g => {
                const f = Math.min(1, (g - u) / t)
                    , x = f < 1 ? 1 - Math.pow(1 - f, 3) + Math.sin(f * Math.PI) * .055 * (1 - f) : 1;
                r(Math.round(a + (c - a) * x)),
                    f < 1 ? s.current = requestAnimationFrame(h) : (o.current = c,
                        r(c))
            }
                ;
            return s.current = requestAnimationFrame(h),
                () => cancelAnimationFrame(s.current)
        }
            , [e]),
            n
    }
    , Qn = ({ value: e, style: t }) => {
        const n = /^-?\d+$/.test(String(e))
            , r = Hh(n ? Number(e) : 0);
        return n ? i.jsx("span", {
            style: {
                ...t,
                fontVariantNumeric: "tabular-nums"
            },
            children: r
        }) : i.jsx("span", {
            className: "numIn",
            style: t,
            children: e
        }, e)
    }
    , Zt = ({ on: e, onChange: t, tone: n }) => {
        const r = D()
            , o = n || r.acc;
        return i.jsx("button", {
            onClick: () => {
                W.tap(),
                    t(!e)
            }
            ,
            role: "switch",
            "aria-checked": e,
            style: {
                width: 50,
                height: 30,
                borderRadius: 15,
                flexShrink: 0,
                position: "relative",
                cursor: "pointer",
                border: `1px solid ${e ? o + "66" : r.b2}`,
                background: e ? o : r.s2,
                transition: "background .28s cubic-bezier(.3,.9,.3,1), border-color .28s",
                boxShadow: e ? `0 0 0 3px ${o}1f` : "none",
                WebkitTapHighlightColor: "transparent",
                touchAction: "manipulation",
                padding: 0
            },
            children: i.jsx("span", {
                className: "knob",
                style: {
                    position: "absolute",
                    top: 3,
                    left: 3,
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    background: e ? r.id === "light" ? "#fff" : r.accTxt : r.t3,
                    transform: `translateX(${e ? 20 : 0}px)`,
                    transition: "transform .3s cubic-bezier(.32,1.3,.36,1), background .28s",
                    boxShadow: "0 1px 3px rgba(0,0,0,.3)",
                    transformOrigin: e ? "right center" : "left center"
                }
            }, String(e))
        })
    }
    , mi = ({ value: e, min: t = 1, max: n = 99, step: r = 1, unit: o, onChange: s, width: l = 104 }) => {
        const a = D()
            , c = h => {
                const g = Math.max(t, Math.min(n, e + h * r));
                g !== e && (W.select(),
                    s(g))
            }
            , u = ({ d: h, children: g }) => i.jsx("button", {
                onClick: () => c(h),
                disabled: h < 0 ? e <= t : e >= n,
                style: {
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    flexShrink: 0,
                    cursor: "pointer",
                    background: "transparent",
                    border: "none",
                    color: a.t2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: (h < 0 ? e <= t : e >= n) ? .25 : 1,
                    transition: "opacity .18s",
                    WebkitTapHighlightColor: "transparent"
                },
                children: g
            });
        return i.jsxs("span", {
            style: {
                display: "inline-flex",
                alignItems: "center",
                flexShrink: 0,
                width: l,
                background: a.s1,
                border: `1px solid ${a.b1}`,
                borderRadius: 12,
                padding: 2
            },
            children: [i.jsx(u, {
                d: -1,
                children: i.jsx("svg", {
                    width: "13",
                    height: "13",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.4",
                    strokeLinecap: "round",
                    children: i.jsx("path", {
                        d: "M5 12h14"
                    })
                })
            }), i.jsxs("span", {
                style: {
                    flex: 1,
                    textAlign: "center",
                    minWidth: 0
                },
                children: [i.jsx("span", {
                    className: "numIn",
                    style: {
                        display: "inline-block",
                        fontFamily: "'SF Mono','Fira Code',monospace",
                        fontSize: 14,
                        fontWeight: 700,
                        color: a.t1,
                        fontVariantNumeric: "tabular-nums"
                    },
                    children: e
                }, e), o && i.jsx("span", {
                    style: {
                        fontSize: 10.5,
                        color: a.t3,
                        marginLeft: 2
                    },
                    children: o
                })]
            }), i.jsx(u, {
                d: 1,
                children: i.jsx("svg", {
                    width: "13",
                    height: "13",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.4",
                    strokeLinecap: "round",
                    children: i.jsx("path", {
                        d: "M12 5v14M5 12h14"
                    })
                })
            })]
        })
    }
    , qo = ({ value: e, options: t, onChange: n }) => {
        const r = D();
        return i.jsx("span", {
            style: {
                display: "inline-flex",
                gap: 3,
                background: r.s1,
                border: `1px solid ${r.b1}`,
                borderRadius: 11,
                padding: 3,
                flexShrink: 0
            },
            children: t.map(o => {
                const s = o.v === e;
                return i.jsx("button", {
                    onClick: () => {
                        W.select(),
                            n(o.v)
                    }
                    ,
                    style: {
                        padding: "5px 11px",
                        borderRadius: 8,
                        cursor: "pointer",
                        border: "none",
                        fontFamily: "inherit",
                        fontSize: 12,
                        fontWeight: s ? 700 : 500,
                        background: s ? r.s3 : "transparent",
                        color: s ? r.t1 : r.t3,
                        transition: "all .2s cubic-bezier(.2,0,0,1)",
                        WebkitTapHighlightColor: "transparent"
                    },
                    children: o.l
                }, o.v)
            }
            )
        })
    }
    , jn = ({ label: e, children: t, delay: n = 0 }) => {
        const r = D();
        return i.jsxs("div", {
            className: "rowIn",
            style: {
                animationDelay: `${n}s`
            },
            children: [i.jsx("p", {
                style: {
                    fontSize: 10,
                    fontWeight: 700,
                    color: r.t3,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    marginBottom: 9,
                    paddingLeft: 3
                },
                children: e
            }), i.jsx("div", {
                style: {
                    ...ne(r, .04),
                    borderRadius: 16,
                    overflow: "hidden"
                },
                children: t
            })]
        })
    }
    , ue = ({ icon: e, title: t, note: n, right: r, onClick: o, tone: s, last: l }) => {
        const a = D()
            , [c, u] = w.useState(!1)
            , h = o ? "button" : "div";
        return i.jsxs(h, {
            onClick: o ? g => {
                W.tap(),
                    o(g)
            }
                : void 0,
            onMouseEnter: () => u(!0),
            onMouseLeave: () => u(!1),
            style: {
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "13px 14px",
                textAlign: "left",
                border: "none",
                borderBottom: l ? "none" : `1px solid ${a.b1}`,
                background: o && c ? a.s1 : "transparent",
                cursor: o ? "pointer" : "default",
                fontFamily: "inherit",
                transition: "background .16s",
                WebkitTapHighlightColor: "transparent"
            },
            children: [e && i.jsx("span", {
                style: {
                    width: 32,
                    height: 32,
                    borderRadius: 10,
                    flexShrink: 0,
                    background: s ? `${s}18` : a.s2,
                    border: `1px solid ${s ? s + "2e" : a.b1}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                },
                children: e
            }), i.jsxs("span", {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [i.jsx("span", {
                    style: {
                        display: "block",
                        fontSize: 14,
                        fontWeight: 600,
                        color: s || a.t1,
                        letterSpacing: "-0.01em"
                    },
                    children: t
                }), n && i.jsx("span", {
                    style: {
                        display: "block",
                        fontSize: 11.5,
                        color: a.t3,
                        marginTop: 2,
                        lineHeight: 1.45
                    },
                    children: n
                })]
            }), r]
        })
    }
    , Ji = ({ label: e, done: t, tone: n }) => {
        const r = D()
            , o = n || r.err
            , [s, l] = w.useState(!1)
            , a = w.useRef(null)
            , c = () => {
                l(!0),
                    W.press(),
                    a.current = setTimeout(() => {
                        W.heavy(),
                            l(!1),
                            t()
                    }
                        , 1400)
            }
            , u = () => {
                clearTimeout(a.current),
                    l(!1)
            }
            ;
        return i.jsxs("button", {
            onTouchStart: c,
            onTouchEnd: u,
            onTouchCancel: u,
            onMouseDown: c,
            onMouseUp: u,
            onMouseLeave: u,
            className: s ? "danger" : void 0,
            style: {
                position: "relative",
                width: "100%",
                padding: "13px",
                borderRadius: 13,
                overflow: "hidden",
                cursor: "pointer",
                fontFamily: "inherit",
                background: `${o}14`,
                border: `1px solid ${o}3a`,
                color: o,
                fontSize: 13.5,
                fontWeight: 700,
                letterSpacing: "-0.01em",
                WebkitTapHighlightColor: "transparent",
                touchAction: "manipulation"
            },
            children: [s && i.jsx("span", {
                className: "fill",
                style: {
                    position: "absolute",
                    inset: 0,
                    background: `${o}2e`,
                    pointerEvents: "none"
                }
            }), i.jsx("span", {
                style: {
                    position: "relative"
                },
                children: s ? "Ushlab turing…" : e
            })]
        })
    }
    , Uh = ({ onBack: e, themeId: t, setThemeId: n }) => {
        const r = D()
            , o = Vt()
            , { cfg: s, setCfg: l, people: a, bots: c, setPeople: u, setBots: h, setAccount: g, role: f, setRole: x, setPin: y } = mn()
            , [S, b] = w.useState(null)
            , p = (j, C) => l(_ => ({
                ..._,
                [j]: C
            }))
            , d = a.reduce((j, C) => j + C.cards.length, 0)
            , m = c.filter(j => j.connected).length
            , v = j => {
                j === "cards" && (u([]),
                    o({
                        kind: "ok",
                        title: "Kartalar tozalandi"
                    })),
                    j === "bots" && (h(C => C.map(_ => ({
                        id: _.id,
                        username: "",
                        connected: !1,
                        active: 0,
                        maxLogins: 15,
                        online: !1
                    }))),
                        g(""),
                        o({
                            kind: "ok",
                            title: "Botlar tozalandi"
                        })),
                    j === "all" && (u([]),
                        h(C => C.map(_ => ({
                            id: _.id,
                            username: "",
                            connected: !1,
                            active: 0,
                            maxLogins: 15,
                            online: !1
                        }))),
                        g(""),
                        o({
                            kind: "err",
                            title: "Hamma narsa tozalandi"
                        })),
                    b(null)
            }
            , k = async () => {
                const j = JSON.stringify({
                    v: 1,
                    at: new Date().toISOString(),
                    people: a,
                    bots: c,
                    cfg: s
                }, null, 2)
                    , C = await Al(j);
                o(C ? {
                    kind: "ok",
                    title: "Zaxira nusxalandi",
                    note: `${d} karta · ${m} bot`,
                    ms: 3e3
                } : {
                    kind: "err",
                    title: "Nusxalab bo'lmadi"
                })
            }
            ;
        return i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 20,
                maxWidth: 640,
                paddingBottom: 8
            },
            children: [S && i.jsx(Yr, {
                onClose: () => b(null),
                children: i.jsxs("div", {
                    style: {
                        padding: "24px 22px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 17
                    },
                    children: [i.jsxs("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 12
                        },
                        children: [i.jsx("span", {
                            style: {
                                width: 38,
                                height: 38,
                                borderRadius: 12,
                                flexShrink: 0,
                                background: `${r.err}18`,
                                border: `1px solid ${r.err}35`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            },
                            children: i.jsx(M.Warn, {
                                s: 17,
                                c: r.err
                            })
                        }), i.jsxs("div", {
                            children: [i.jsx("p", {
                                style: {
                                    fontWeight: 700,
                                    fontSize: 15.5,
                                    letterSpacing: "-0.02em"
                                },
                                children: S.title
                            }), i.jsx("p", {
                                style: {
                                    fontSize: 12.5,
                                    color: r.t3,
                                    marginTop: 3,
                                    lineHeight: 1.5
                                },
                                children: S.note
                            })]
                        })]
                    }), i.jsx(Ji, {
                        label: "Bosib turing — o'chirish",
                        done: () => v(S.what)
                    }), i.jsx(Z, {
                        v: "ghost",
                        full: !0,
                        onClick: () => b(null),
                        children: "Bekor"
                    })]
                })
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 12
                },
                children: [i.jsx("button", {
                    onClick: e,
                    "aria-label": "Orqaga",
                    style: {
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        flexShrink: 0,
                        cursor: "pointer",
                        background: r.s1,
                        border: `1px solid ${r.b1}`,
                        color: r.t2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    },
                    children: i.jsx(M.Left, {})
                }), i.jsxs("div", {
                    children: [i.jsx("h1", {
                        style: {
                            fontSize: 23,
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1
                        },
                        children: "Sozlamalar"
                    }), i.jsx("p", {
                        style: {
                            fontSize: 12,
                            color: r.t3,
                            marginTop: 2
                        },
                        children: "Tizim xatti-harakati va xavfsizlik"
                    })]
                })]
            }), i.jsxs(jn, {
                label: "Oqim va limitlar",
                delay: .02,
                children: [i.jsx(ue, {
                    icon: i.jsx(M.Bot, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Bir vaqtda oqim",
                    note: "Parallel ishlaydigan maksimal buyurtma",
                    right: i.jsx(mi, {
                        value: s.streams,
                        min: 1,
                        max: 20,
                        onChange: j => p("streams", j),
                        width: 94
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Sig, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Qayta urinish",
                    note: "Karta rad etilsa necha marta sinalsin",
                    right: i.jsx(mi, {
                        value: s.retry,
                        min: 0,
                        max: 5,
                        onChange: j => p("retry", j),
                        width: 94
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Card, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Karta limiti",
                    note: "Bitta kartadan nechta premium olinadi",
                    right: i.jsx(mi, {
                        value: s.cardCap,
                        min: 1,
                        max: 10,
                        onChange: j => p("cardCap", j),
                        width: 94
                    }),
                    last: !0
                })]
            }), i.jsxs(jn, {
                label: "Xavfsizlik",
                delay: .07,
                children: [i.jsx(ue, {
                    icon: i.jsx(M.Lock, {
                        s: 16,
                        c: r.ok
                    }),
                    title: "PIN qulfi",
                    note: "Ilova ochilganda kod so'raladi",
                    right: i.jsx(Yt, {
                        v: "ok",
                        children: "Yoqilgan"
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Sig, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Kodni o'zgartirish",
                    note: "Keyingi ochilishda yangi kod so'raladi",
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: () => {
                        y(null),
                            o({
                                kind: "warn",
                                title: "Kod tozalandi",
                                note: "Ilovani qayta oching"
                            })
                    }
                }), s.pin && i.jsx(ue, {
                    icon: i.jsx(M.Clock, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Avtoqulf",
                    note: "Fon rejimida shuncha turgach qulflanadi",
                    right: i.jsx(qo, {
                        value: s.lockAfter,
                        onChange: j => p("lockAfter", j),
                        options: [{
                            v: 1,
                            l: "1d"
                        }, {
                            v: 5,
                            l: "5d"
                        }, {
                            v: 15,
                            l: "15d"
                        }, {
                            v: 0,
                            l: "Yo'q"
                        }]
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Card, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Raqamni yashirish",
                    note: "Ishchilar faqat oxirgi 4 raqamni ko'radi",
                    right: i.jsx(Zt, {
                        on: s.maskPan,
                        onChange: j => p("maskPan", j)
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.User, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Kirgan qurilmalar",
                    note: "1 ta faol sessiya",
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: () => o({
                        kind: "info",
                        title: "Sessiyalar",
                        note: "Server ulangach ishlaydi"
                    }),
                    last: !0
                })]
            }), i.jsxs(jn, {
                label: "Bildirishnomalar",
                delay: .12,
                children: [i.jsx(ue, {
                    icon: i.jsx(M.Star, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Premium olinganda",
                    right: i.jsx(Zt, {
                        on: s.nOk,
                        onChange: j => p("nOk", j),
                        tone: r.ok
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Warn, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Karta limitga tushganda",
                    right: i.jsx(Zt, {
                        on: s.nLimit,
                        onChange: j => p("nLimit", j),
                        tone: r.warn
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.X, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Xato bo'lganda",
                    right: i.jsx(Zt, {
                        on: s.nErr,
                        onChange: j => p("nErr", j),
                        tone: r.err
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Clock, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Kunlik hisobot",
                    note: s.daily ? `Har kuni ${String(s.dailyAt).padStart(2, "0")}:00 da` : "O'chirilgan",
                    right: i.jsx(Zt, {
                        on: s.daily,
                        onChange: j => p("daily", j)
                    }),
                    last: !s.daily
                }), s.daily && i.jsx(ue, {
                    icon: i.jsx(M.Sig, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Hisobot vaqti",
                    right: i.jsx(mi, {
                        value: s.dailyAt,
                        min: 0,
                        max: 23,
                        unit: ":00",
                        onChange: j => p("dailyAt", j),
                        width: 110
                    }),
                    last: !0
                })]
            }), i.jsxs(jn, {
                label: "Rol (demo)",
                delay: .15,
                children: [i.jsx(ue, {
                    icon: i.jsx(M.User, {
                        s: 16,
                        c: r.warn
                    }),
                    title: "Yangi foydalanuvchi",
                    tone: r.warn,
                    note: "Kanal → PIN → taklif kodi jarayonini sinash",
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: () => {
                        x(null),
                            y(null),
                            o({
                                kind: "info",
                                title: "Kirish jarayoni",
                                note: "Ilovani qayta oching"
                            })
                    }
                }), i.jsx(ue, {
                    icon: i.jsx(M.Send, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Kirish oqimini sinash",
                    note: "Kanal → kod → rol ketma-ketligini ko'rish",
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: () => {
                        x(null),
                            o({
                                kind: "info",
                                title: "Kirish oqimi",
                                note: "Kod: PRT-K7M2-QX94-BD5N"
                            })
                    }
                }), i.jsx(ue, {
                    icon: i.jsx(M.Team, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Panel ko'rinishi",
                    note: f === "owner" ? "Egasi — hammasi ochiq" : f === "partner" ? "Hamkor — o'z ishchilari" : "Ishchi — bot va jamoa yo'q",
                    right: i.jsx(qo, {
                        value: f,
                        onChange: j => {
                            x(j),
                                o({
                                    kind: "info",
                                    title: "Rol almashtirildi",
                                    note: {
                                        owner: "Egasi",
                                        partner: "Hamkor",
                                        worker: "Ishchi"
                                    }[j]
                                })
                        }
                        ,
                        options: [{
                            v: "owner",
                            l: "Egasi"
                        }, {
                            v: "partner",
                            l: "Hamkor"
                        }, {
                            v: "worker",
                            l: "Ishchi"
                        }]
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.User, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Yangi a'zo sifatida kirish",
                    note: "Kanal → kod ekranini sinab ko'rish",
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: () => {
                        x(null),
                            o({
                                kind: "info",
                                title: "Kirish oqimi ochildi"
                            })
                    }
                    ,
                    last: !0
                })]
            }), i.jsxs(jn, {
                label: "Ko'rinish",
                delay: .17,
                children: [i.jsx(ue, {
                    icon: i.jsx(M.Theme, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Mavzu",
                    right: i.jsx(qo, {
                        value: t,
                        onChange: n,
                        options: [{
                            v: "amoled",
                            l: "Qora"
                        }, {
                            v: "stitch",
                            l: "Ko'k"
                        }, {
                            v: "light",
                            l: "Yorug'"
                        }]
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Sig, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Haptik javob",
                    note: "Bosganda telefon tebranadi",
                    right: i.jsx(Zt, {
                        on: s.haptic,
                        onChange: j => {
                            bd(j),
                                p("haptic", j),
                                j && W.ok()
                        }
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Play, {
                        s: 16,
                        c: r.t2
                    }),
                    title: "Harakatni kamaytirish",
                    note: "Sekin telefonlar uchun animatsiyalar qisqaradi",
                    right: i.jsx(Zt, {
                        on: s.calm,
                        onChange: j => p("calm", j)
                    }),
                    last: !0
                })]
            }), i.jsxs(jn, {
                label: "Ma'lumot",
                delay: .22,
                children: [i.jsx(ue, {
                    icon: i.jsx(M.Copy, {
                        s: 15,
                        c: r.t2
                    }),
                    title: "Zaxira nusxa",
                    note: `${a.length} shaxs · ${d} karta · ${m} bot`,
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: k
                }), i.jsx(ue, {
                    icon: i.jsx(M.Trash, {
                        s: 15,
                        c: r.warn
                    }),
                    title: "Kartalarni tozalash",
                    tone: r.warn,
                    note: "Barcha shaxs va kartalar o'chadi",
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: () => b({
                        what: "cards",
                        title: "Kartalarni tozalash",
                        note: `${a.length} shaxs va ${d} karta butunlay o'chiriladi.`
                    })
                }), i.jsx(ue, {
                    icon: i.jsx(M.Trash, {
                        s: 15,
                        c: r.warn
                    }),
                    title: "Botlarni uzish",
                    tone: r.warn,
                    note: "Dostup hisob va botlar uziladi",
                    right: i.jsx(M.Right, {
                        s: 14,
                        c: r.t3
                    }),
                    onClick: () => b({
                        what: "bots",
                        title: "Botlarni uzish",
                        note: "Dostup hisob va barcha ulangan botlar uziladi."
                    }),
                    last: !0
                })]
            }), i.jsxs("div", {
                className: "rowIn",
                style: {
                    animationDelay: "0.27s"
                },
                children: [i.jsx("p", {
                    style: {
                        fontSize: 10,
                        fontWeight: 700,
                        color: r.err,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        marginBottom: 9,
                        paddingLeft: 3
                    },
                    children: "Xavfli hudud"
                }), i.jsxs("div", {
                    style: {
                        borderRadius: 16,
                        padding: 16,
                        background: `${r.err}0d`,
                        border: `1px solid ${r.err}2e`
                    },
                    children: [i.jsx("p", {
                        style: {
                            fontSize: 14,
                            fontWeight: 700,
                            color: r.err,
                            letterSpacing: "-0.01em"
                        },
                        children: "Hammasini o'chirish"
                    }), i.jsx("p", {
                        style: {
                            fontSize: 12,
                            color: r.t3,
                            marginTop: 5,
                            marginBottom: 14,
                            lineHeight: 1.55
                        },
                        children: "Kartalar, botlar, dostup hisob — hammasi yo'q qilinadi. Bu amalni qaytarib bo'lmaydi."
                    }), i.jsx(Ji, {
                        label: "Bosib turing — hammasini o'chirish",
                        done: () => v("all")
                    })]
                })]
            }), i.jsx("div", {
                className: "rowIn",
                style: {
                    animationDelay: "0.32s",
                    textAlign: "center",
                    padding: "6px 0 4px"
                },
                children: i.jsx("p", {
                    style: {
                        fontSize: 11,
                        color: r.t4,
                        fontFamily: "'SF Mono',monospace",
                        letterSpacing: "0.06em"
                    },
                    children: "PremoLux · v1.0.0"
                })
            })]
        })
    }
    , oc = {
        folder: ({ c: e, a: t }) => i.jsxs("svg", {
            width: "92",
            height: "76",
            viewBox: "0 0 92 76",
            fill: "none",
            children: [i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 230,
                    animationDelay: "0s"
                },
                d: "M8 22a5 5 0 015-5h20l7 8h39a5 5 0 015 5v33a5 5 0 01-5 5H13a5 5 0 01-5-5z",
                stroke: e,
                strokeWidth: "2",
                strokeLinejoin: "round"
            }), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 120,
                    animationDelay: ".3s"
                },
                d: "M16 41h60",
                stroke: e,
                strokeWidth: "2",
                strokeLinecap: "round",
                opacity: ".45"
            }), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 90,
                    animationDelay: ".42s"
                },
                d: "M16 50h38",
                stroke: e,
                strokeWidth: "2",
                strokeLinecap: "round",
                opacity: ".28"
            }), i.jsx("circle", {
                className: "ePop",
                style: {
                    animationDelay: ".72s"
                },
                cx: "70",
                cy: "20",
                r: "11",
                fill: t
            }), i.jsx("path", {
                className: "ePop",
                style: {
                    animationDelay: ".8s"
                },
                d: "M70 15v10M65 20h10",
                stroke: "#fff",
                strokeWidth: "2.2",
                strokeLinecap: "round"
            })]
        }),
        card: ({ c: e, a: t }) => i.jsxs("svg", {
            width: "96",
            height: "72",
            viewBox: "0 0 96 72",
            fill: "none",
            children: [i.jsx("rect", {
                className: "sketch",
                style: {
                    "--len": 250,
                    animationDelay: "0s"
                },
                x: "9",
                y: "14",
                width: "70",
                height: "45",
                rx: "7",
                stroke: e,
                strokeWidth: "2"
            }), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 72,
                    animationDelay: ".34s"
                },
                d: "M9 28h70",
                stroke: e,
                strokeWidth: "2"
            }), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 26,
                    animationDelay: ".46s"
                },
                d: "M18 46h14",
                stroke: e,
                strokeWidth: "2.4",
                strokeLinecap: "round",
                opacity: ".5"
            }), i.jsx("circle", {
                className: "ePop",
                style: {
                    animationDelay: ".72s"
                },
                cx: "76",
                cy: "52",
                r: "12",
                fill: t
            }), i.jsx("path", {
                className: "ePop",
                style: {
                    animationDelay: ".8s"
                },
                d: "M76 46v12M70 52h12",
                stroke: "#fff",
                strokeWidth: "2.3",
                strokeLinecap: "round"
            })]
        }),
        bank: ({ c: e, a: t }) => i.jsxs("svg", {
            width: "92",
            height: "74",
            viewBox: "0 0 92 74",
            fill: "none",
            children: [i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 110,
                    animationDelay: "0s"
                },
                d: "M10 28L46 9l36 19",
                stroke: e,
                strokeWidth: "2",
                strokeLinejoin: "round"
            }), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 76,
                    animationDelay: ".26s"
                },
                d: "M10 28h72",
                stroke: e,
                strokeWidth: "2",
                strokeLinecap: "round"
            }), [22, 38, 54, 70].map((n, r) => i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 26,
                    animationDelay: `${.36 + r * .07}s`
                },
                d: `M${n} 32v22`,
                stroke: e,
                strokeWidth: "2",
                strokeLinecap: "round",
                opacity: ".55"
            }, n)), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 76,
                    animationDelay: ".68s"
                },
                d: "M10 58h72",
                stroke: e,
                strokeWidth: "2",
                strokeLinecap: "round"
            }), i.jsx("circle", {
                className: "ePop",
                style: {
                    animationDelay: ".88s"
                },
                cx: "76",
                cy: "58",
                r: "11",
                fill: t
            }), i.jsx("path", {
                className: "ePop",
                style: {
                    animationDelay: ".95s"
                },
                d: "M76 53v10M71 58h10",
                stroke: "#fff",
                strokeWidth: "2.2",
                strokeLinecap: "round"
            })]
        }),
        none: ({ c: e }) => i.jsxs("svg", {
            width: "88",
            height: "72",
            viewBox: "0 0 88 72",
            fill: "none",
            children: [i.jsx("circle", {
                className: "sketch",
                style: {
                    "--len": 170,
                    animationDelay: "0s"
                },
                cx: "38",
                cy: "32",
                r: "21",
                stroke: e,
                strokeWidth: "2"
            }), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 34,
                    animationDelay: ".38s"
                },
                d: "M54 48l14 14",
                stroke: e,
                strokeWidth: "2.6",
                strokeLinecap: "round"
            }), i.jsx("path", {
                className: "sketch",
                style: {
                    "--len": 26,
                    animationDelay: ".52s"
                },
                d: "M31 32h14",
                stroke: e,
                strokeWidth: "2.4",
                strokeLinecap: "round",
                opacity: ".5"
            })]
        })
    }
    , On = ({ art: e = "folder", title: t, note: n, action: r, onAction: o }) => {
        const s = D()
            , l = oc[e] || oc.folder;
        return i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "34px 22px 30px",
                borderRadius: 16,
                border: `1px dashed ${s.b1}`,
                background: s.id === "light" ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.015)"
            },
            children: [i.jsx("span", {
                className: "drift",
                style: {
                    display: "block",
                    marginBottom: 16,
                    opacity: .9
                },
                children: i.jsx(l, {
                    c: s.t3,
                    a: s.acc
                })
            }), i.jsx("p", {
                className: "eUp",
                style: {
                    animationDelay: ".5s",
                    fontSize: 15.5,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: s.t1
                },
                children: t
            }), n && i.jsx("p", {
                className: "eUp",
                style: {
                    animationDelay: ".58s",
                    fontSize: 13,
                    color: s.t3,
                    marginTop: 6,
                    lineHeight: 1.55,
                    maxWidth: 250
                },
                children: n
            }), r && i.jsx("span", {
                className: "eUp",
                style: {
                    animationDelay: ".68s",
                    marginTop: 18,
                    display: "block"
                },
                children: i.jsxs(Z, {
                    onClick: o,
                    children: [i.jsx(M.Plus, {
                        s: 13,
                        c: s.accTxt
                    }), r]
                })
            })]
        })
    }
    , Yh = 3
    , sc = new Set
    , yt = e => {
        const t = e.limit || Yh
            , n = Math.min(t, e.used || 0)
            , r = t - n;
        let o = !1
            , s = !1;
        const l = /^(\d{2})\/(\d{2})$/.exec(e.exp || "");
        if (l) {
            const c = +l[1]
                , u = 2e3 + +l[2]
                , h = new Date(u, c, 0, 23, 59, 59)
                , g = new Date;
            o = h < g,
                s = !o && h - g < 1e3 * 60 * 60 * 24 * 75
        }
        const a = o ? "expired" : r <= 0 ? "limit" : s ? "soon" : n === 0 ? "fresh" : "active";
        return {
            cap: t,
            used: n,
            left: r,
            state: a,
            expired: o,
            soon: s
        }
    }
    , qh = e => ({
        fresh: {
            tone: e.ok,
            label: "Yangi",
            short: "yangi"
        },
        active: {
            tone: e.ok,
            label: "Faol",
            short: "faol"
        },
        soon: {
            tone: e.warn,
            label: "Muddati yaqin",
            short: "muddat"
        },
        limit: {
            tone: e.err,
            label: "Limit tugadi",
            short: "limit"
        },
        expired: {
            tone: e.t3,
            label: "Muddati tugagan",
            short: "eskirgan"
        }
    })
    , Kh = ({ used: e, cap: t, tone: n, dead: r }) => {
        const o = D();
        return i.jsx("span", {
            style: {
                display: "inline-flex",
                gap: 3,
                alignItems: "center"
            },
            children: Array.from({
                length: t
            }, (s, l) => i.jsx("span", {
                style: {
                    width: 16,
                    height: 4,
                    borderRadius: 2,
                    display: "block",
                    overflow: "hidden",
                    background: o.b1
                },
                children: i.jsx("span", {
                    className: l < e ? "pip" : void 0,
                    style: {
                        display: "block",
                        height: "100%",
                        width: "100%",
                        borderRadius: 2,
                        background: l < e ? r ? o.t4 : n : "transparent",
                        animationDelay: `${l * .05}s`
                    }
                })
            }, l))
        })
    }
    , Xh = ({ text: e, tone: t, animate: n }) => i.jsx("span", {
        className: n ? "stamp" : void 0,
        style: {
            position: "absolute",
            top: "50%",
            left: "50%",
            zIndex: 6,
            transform: "translate(-50%,-50%) rotate(-13deg)",
            transformOrigin: "center",
            pointerEvents: "none"
        },
        children: i.jsx("span", {
            style: {
                display: "inline-block",
                padding: "4px 14px",
                borderRadius: 6,
                border: `2.5px solid ${t}`,
                boxShadow: `inset 0 0 0 1.5px ${t}44`,
                color: t,
                background: `${t}12`,
                fontFamily: "'Inter',sans-serif",
                fontWeight: 900,
                fontSize: 15,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                opacity: .92
            },
            children: e
        })
    })
    , Al = async e => {
        try {
            return await navigator.clipboard.writeText(e),
                !0
        } catch {
            try {
                const t = document.createElement("textarea");
                return t.value = e,
                    t.style.cssText = "position:fixed;opacity:0;",
                    document.body.appendChild(t),
                    t.select(),
                    document.execCommand("copy"),
                    t.remove(),
                    !0
            } catch {
                return !1
            }
        }
    }
    , gi = ({ label: e, value: t, mono: n = !0, grow: r, tone: o, wide: s }) => {
        const l = D()
            , [a, c] = w.useState(!1);
        return i.jsxs("button", {
            onTouchStart: u => u.stopPropagation(),
            onTouchEnd: u => u.stopPropagation(),
            onTouchMove: u => u.stopPropagation(),
            onMouseDown: u => u.stopPropagation(),
            onMouseUp: u => u.stopPropagation(),
            onClick: async u => {
                u.stopPropagation(),
                    await Al(t) && (W.ok(),
                        c(!0),
                        setTimeout(() => c(!1), 1200))
            }
            ,
            style: {
                flex: r ? 1 : "none",
                minWidth: 0,
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "9px 11px",
                borderRadius: 11,
                cursor: "pointer",
                background: a ? l.okA : l.s2,
                border: `1px solid ${a ? l.ok + "66" : l.b2}`,
                boxShadow: a ? `0 0 0 3px ${l.okA}` : "none",
                fontFamily: "inherit",
                transition: "all .2s cubic-bezier(.2,0,0,1)",
                WebkitTapHighlightColor: "transparent",
                touchAction: "manipulation"
            },
            children: [i.jsxs("span", {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [i.jsx("span", {
                    style: {
                        display: "block",
                        fontSize: 8,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: a ? l.ok : l.t4,
                        textTransform: "uppercase",
                        marginBottom: 2
                    },
                    children: a ? "Nusxalandi" : e
                }), i.jsx("span", {
                    style: {
                        display: "block",
                        fontFamily: n ? "'SF Mono','Fira Code',monospace" : "inherit",
                        fontSize: s ? 15 : n ? 13.5 : 12.5,
                        fontWeight: 700,
                        letterSpacing: n ? "0.6px" : "0",
                        color: a ? l.ok : o || l.t1,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                    },
                    children: t
                })]
            }), a ? i.jsx(M.Check, {
                s: 13,
                c: l.ok
            }) : i.jsxs("svg", {
                width: "13",
                height: "13",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: l.t3,
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                style: {
                    flexShrink: 0
                },
                children: [i.jsx("rect", {
                    x: "9",
                    y: "9",
                    width: "12",
                    height: "12",
                    rx: "2.5"
                }), i.jsx("path", {
                    d: "M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1"
                })]
            })]
        })
    }
    , Vh = ({ card: e, children: t }) => {
        const n = D()
            , r = qr(e.bankId)
            , [o, s] = w.useState(!1)
            , l = w.useRef(!1)
            , a = w.useRef({
                x: 0,
                y: 0
            })
            , c = w.useRef(0)
            , u = y => {
                var b;
                l.current = !1;
                const S = (b = y.touches) == null ? void 0 : b[0];
                a.current = {
                    x: S ? S.clientX : y.clientX,
                    y: S ? S.clientY : y.clientY
                }
            }
            , h = y => {
                var d;
                const S = (d = y.touches) == null ? void 0 : d[0]
                    , b = S ? S.clientX : y.clientX
                    , p = S ? S.clientY : y.clientY;
                (Math.abs(b - a.current.x) > 8 || Math.abs(p - a.current.y) > 8) && (l.current = !0)
            }
            , g = () => {
                W.tap(),
                    s(y => !y)
            }
            , f = () => {
                c.current = Date.now(),
                    !l.current && g()
            }
            , x = () => {
                Date.now() - c.current < 800 || l.current || g()
            }
            ;
        return i.jsx("div", {
            className: "flipStage",
            onTouchStart: u,
            onTouchMove: h,
            onTouchEnd: f,
            onMouseDown: u,
            onMouseMove: y => {
                y.buttons && h(y)
            }
            ,
            onMouseUp: x,
            onContextMenu: y => y.preventDefault(),
            style: {
                position: "relative",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
                cursor: "pointer"
            },
            children: i.jsxs("div", {
                className: "flipInner",
                style: {
                    position: "relative",
                    transform: o ? "rotateY(180deg)" : "rotateY(0deg)"
                },
                children: [i.jsx("div", {
                    className: "flipFace",
                    style: {
                        position: "relative",
                        zIndex: o ? 1 : 2
                    },
                    children: t
                }), i.jsxs("div", {
                    className: "flipFace",
                    style: {
                        transform: "rotateY(180deg)",
                        borderRadius: 13,
                        overflow: "hidden",
                        zIndex: o ? 2 : 1,
                        background: n.id === "light" ? `linear-gradient(135deg, ${r.c}12, rgba(255,255,255,0.99) 55%)` : `linear-gradient(135deg, ${r.c}22, rgba(12,12,14,0.98) 55%)`,
                        border: `1px solid ${r.c}3a`,
                        padding: "11px 12px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 7
                    },
                    children: [i.jsxs("div", {
                        style: {
                            display: "flex",
                            gap: 7,
                            alignItems: "stretch"
                        },
                        children: [i.jsx(gi, {
                            label: "Karta raqami",
                            value: e.num,
                            grow: !0,
                            wide: !0
                        }), i.jsx("button", {
                            onTouchStart: y => y.stopPropagation(),
                            onTouchEnd: y => y.stopPropagation(),
                            onTouchMove: y => y.stopPropagation(),
                            onMouseDown: y => y.stopPropagation(),
                            onMouseUp: y => y.stopPropagation(),
                            onClick: y => {
                                y.stopPropagation(),
                                    W.tap(),
                                    s(!1)
                            }
                            ,
                            "aria-label": "Yopish",
                            style: {
                                width: 44,
                                flexShrink: 0,
                                borderRadius: 11,
                                cursor: "pointer",
                                background: n.s2,
                                border: `1px solid ${n.b2}`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                WebkitTapHighlightColor: "transparent",
                                touchAction: "manipulation",
                                transition: "background .16s"
                            },
                            children: i.jsxs("svg", {
                                width: "17",
                                height: "17",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: n.t2,
                                strokeWidth: "1.9",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: [i.jsx("path", {
                                    d: "M4 9h11a5 5 0 010 10h-3"
                                }), i.jsx("path", {
                                    d: "M8 5L4 9l4 4"
                                })]
                            })
                        })]
                    }), i.jsxs("div", {
                        style: {
                            display: "flex",
                            gap: 7
                        },
                        children: [i.jsx(gi, {
                            label: "CVV",
                            value: e.cvv,
                            tone: r.c
                        }), i.jsx(gi, {
                            label: "Muddat",
                            value: e.exp
                        }), i.jsx(gi, {
                            label: "Egasi",
                            value: e.name,
                            mono: !1,
                            grow: !0
                        })]
                    })]
                })]
            })
        })
    }
    , Qh = ({ title: e, desc: t, onOk: n, onClose: r }) => {
        const o = D();
        return i.jsx(Yr, {
            onClose: r,
            children: i.jsxs("div", {
                style: {
                    padding: "24px 22px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 18
                },
                children: [i.jsx("div", {
                    style: {
                        width: 48,
                        height: 48,
                        borderRadius: 13,
                        background: "rgba(255,69,58,0.1)",
                        border: "1px solid rgba(255,69,58,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    },
                    children: i.jsx(M.Trash, {
                        s: 20,
                        c: o.err
                    })
                }), i.jsxs("div", {
                    style: {
                        textAlign: "center"
                    },
                    children: [i.jsx("p", {
                        style: {
                            fontWeight: 700,
                            fontSize: 15,
                            letterSpacing: "-0.02em",
                            marginBottom: 5
                        },
                        children: e
                    }), i.jsx("p", {
                        style: {
                            fontSize: 12,
                            color: o.t3,
                            lineHeight: 1.6
                        },
                        children: t
                    })]
                }), i.jsxs("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 9,
                        width: "100%"
                    },
                    children: [i.jsx(Z, {
                        v: "danger",
                        onClick: () => {
                            n(),
                                r()
                        }
                        ,
                        children: "O'chirish"
                    }), i.jsx(Z, {
                        v: "primary",
                        onClick: r,
                        children: "Bekor"
                    })]
                })]
            })
        })
    }
    , Gh = ({ onAdd: e, onClose: t }) => {
        const [n, r] = w.useState("")
            , [o, s] = w.useState("")
            , l = () => {
                if (!n.trim()) {
                    s("Bank nomini kiriting");
                    return
                }
                e(n.trim()),
                    t()
            }
            ;
        return i.jsxs(Yr, {
            onClose: t,
            children: [i.jsx(Wl, {
                title: "Bank qo'shish",
                onClose: t
            }), i.jsxs("div", {
                style: {
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 11
                },
                children: [i.jsxs("div", {
                    children: [i.jsx(dt, {
                        children: "Bank nomi"
                    }), i.jsx("input", {
                        value: n,
                        onChange: a => r(a.target.value),
                        placeholder: "Kapitalbank",
                        autoFocus: !0,
                        onKeyDown: a => a.key === "Enter" && l(),
                        style: {
                            fontWeight: 500,
                            fontSize: 16
                        }
                    })]
                }), i.jsx(Ot, {
                    msg: o
                }), i.jsx(Z, {
                    onClick: l,
                    full: !0,
                    sz: "lg",
                    children: n.trim() ? `${n} — Davom →` : "Nomini kiriting"
                })]
            })]
        })
    }
    , Zh = ({ pN: e, bN: t, onAdd: n, onClose: r }) => {
        var y;
        const o = D()
            , s = qr(((y = fn.find(S => S.name === t)) == null ? void 0 : y.id) || "")
            , [l, a] = w.useState({
                name: (e == null ? void 0 : e.toUpperCase()) || "",
                num: "",
                exp: "",
                cvv: ""
            })
            , [c, u] = w.useState("")
            , h = (S, b) => a(p => ({
                ...p,
                [S]: b
            }))
            , g = S => S.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim()
            , f = S => {
                const b = S.replace(/\D/g, "").slice(0, 4);
                return b.length >= 2 ? b.slice(0, 2) + "/" + b.slice(2) : b
            }
            , x = () => {
                var S;
                if (l.num.replace(/\s/g, "").length < 16) {
                    u("16 xonali karta raqami");
                    return
                }
                if (l.exp.length < 5) {
                    u("MM/YY format");
                    return
                }
                if (l.cvv.length < 3) {
                    u("CVV kiriting");
                    return
                }
                if (!l.name.trim()) {
                    u("Ism familiya kiriting");
                    return
                }
                n({
                    ...l,
                    bankId: ((S = fn.find(b => b.name === t)) == null ? void 0 : S.id) || t,
                    id: Date.now(),
                    used: 0,
                    limit: 3
                }),
                    r()
            }
            ;
        return i.jsxs(Yr, {
            onClose: r,
            children: [i.jsx(Wl, {
                title: "Karta qo'shish",
                sub: `${e} · ${t}`,
                onClose: r
            }), i.jsxs("div", {
                style: {
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    maxHeight: "65vh",
                    overflowY: "auto"
                },
                children: [i.jsxs("div", {
                    style: {
                        height: 72,
                        borderRadius: 11,
                        padding: "10px 14px",
                        background: `linear-gradient(130deg,${s.c || "#fff"}14,rgba(0,0,0,0.35))`,
                        border: `1px solid ${s.c || "#888"}1a`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between"
                    },
                    children: [i.jsxs("div", {
                        children: [i.jsx("p", {
                            style: {
                                fontSize: 8,
                                color: s.c || o.t2,
                                fontWeight: 700,
                                letterSpacing: "0.12em",
                                marginBottom: 3
                            },
                            children: t == null ? void 0 : t.toUpperCase()
                        }), i.jsx("p", {
                            style: {
                                fontFamily: "monospace",
                                fontSize: 12,
                                fontWeight: 700,
                                letterSpacing: "1.5px"
                            },
                            children: l.num || "•••• •••• •••• ••••"
                        })]
                    }), i.jsxs("div", {
                        style: {
                            textAlign: "right"
                        },
                        children: [i.jsx("p", {
                            style: {
                                fontSize: 10,
                                fontWeight: 600
                            },
                            children: l.name || "—"
                        }), i.jsx("p", {
                            style: {
                                fontFamily: "monospace",
                                fontSize: 10,
                                color: o.t3,
                                marginTop: 1
                            },
                            children: l.exp || "MM/YY"
                        })]
                    })]
                }), i.jsxs("div", {
                    children: [i.jsx(dt, {
                        children: "Ism familiya"
                    }), i.jsx("input", {
                        value: l.name,
                        onChange: S => h("name", S.target.value.toUpperCase()),
                        placeholder: "ISLOMOV MANSUR",
                        style: {
                            fontWeight: 600
                        }
                    })]
                }), i.jsxs("div", {
                    children: [i.jsx(dt, {
                        children: "Karta raqami"
                    }), i.jsx("input", {
                        value: l.num,
                        onChange: S => h("num", g(S.target.value)),
                        placeholder: "0000 0000 0000 0000",
                        maxLength: 19,
                        style: {
                            fontFamily: "monospace",
                            fontSize: 16,
                            fontWeight: 700,
                            letterSpacing: "1.5px"
                        }
                    })]
                }), i.jsxs("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 9
                    },
                    children: [i.jsxs("div", {
                        children: [i.jsx(dt, {
                            children: "Muddati"
                        }), i.jsx("input", {
                            value: l.exp,
                            onChange: S => h("exp", f(S.target.value)),
                            placeholder: "MM/YY",
                            maxLength: 5,
                            style: {
                                fontFamily: "monospace",
                                fontSize: 16,
                                fontWeight: 700,
                                textAlign: "center"
                            }
                        })]
                    }), i.jsxs("div", {
                        children: [i.jsx(dt, {
                            children: "CVV"
                        }), i.jsx("input", {
                            value: l.cvv,
                            onChange: S => h("cvv", S.target.value.replace(/\D/g, "").slice(0, 3)),
                            placeholder: "•••",
                            maxLength: 3,
                            type: "password",
                            style: {
                                fontFamily: "monospace",
                                fontSize: 18,
                                fontWeight: 800,
                                textAlign: "center",
                                letterSpacing: "4px"
                            }
                        })]
                    })]
                }), i.jsx(Ot, {
                    msg: c
                }), i.jsxs(Z, {
                    onClick: x,
                    full: !0,
                    sz: "lg",
                    children: [i.jsx(M.Check, {}), "Saqlash"]
                })]
            })]
        })
    }
    , Jh = () => {
        var ie;
        const e = D()
            , t = Vt()
            , { people: n, setPeople: r } = mn()
            , [o, s] = w.useState([{
                v: "p"
            }])
            , [l, a] = w.useState(null)
            , [c, u] = w.useState(null)
            , [h, g] = w.useState(!1)
            , [f, x] = w.useState("")
            , [y, S] = w.useState("")
            , [b, p] = w.useState(null)
            , [d, m] = w.useState(null)
            , v = o[o.length - 1]
            , k = I => s([...o, I])
            , j = () => s(o.slice(0, -1))
            , C = I => {
                const K = fn.find(B => B.id === I.bankId);
                return K ? K.name : I.bankId
            }
            , _ = I => [...new Set((I == null ? void 0 : I.cards.map(C)) || [])].map(B => {
                var U;
                return {
                    n: B,
                    bid: ((U = fn.find(V => V.name === B)) == null ? void 0 : U.id) || B,
                    cards: I.cards.filter(V => C(V) === B)
                }
            }
            )
            , F = ((ie = n.find(I => I.id === v.pid)) == null ? void 0 : ie.cards.filter(I => C(I) === v.bn)) || []
            , T = n.find(I => I.id === v.pid)
            , z = async () => {
                if (!f.trim()) {
                    S("Ism kiriting");
                    return
                }
                if (n.find(I => I.name.toLowerCase() === f.toLowerCase())) {
                    S("Bu nom bor");
                    return
                }
                try {
                    const I = await He.post("/people", {
                        name: f.trim()
                    });
                    r(K => [...K, I]),
                        W.ok(),
                        t({
                            kind: "ok",
                            title: "Shaxs qo'shildi",
                            note: f.trim()
                        }),
                        x(""),
                        g(!1),
                        S("")
                } catch (I) {
                    W.err(),
                        S(I.message || "Serverga saqlanmadi")
                }
            }
            , R = I => {
                const K = v.pid;
                a(null),
                    setTimeout(() => k({
                        v: "c",
                        pid: K,
                        bn: I
                    }), 80)
            }
            , X = async I => {
                try {
                    const K = await He.post(`/people/${v.pid}/cards`, I);
                    r(B => B.map(U => U.id === v.pid ? {
                        ...U,
                        cards: [...U.cards, K]
                    } : U)),
                        p(K.id),
                        setTimeout(() => p(null), 1500),
                        W.ok(),
                        t({
                            kind: "ok",
                            title: "Karta qo'shildi",
                            note: `•••• ${I.num.replace(/\s/g, "").slice(-4)}`
                        })
                } catch (K) {
                    W.err(),
                        t({
                            kind: "err",
                            title: "Serverga saqlanmadi",
                            note: K.message
                        })
                }
            }
            , G = I => {
                r(K => K.map(B => B.id === v.pid ? {
                    ...B,
                    cards: B.cards.filter(U => U.id !== I)
                } : B)),
                    He.del(`/cards/${I}`).catch(() => { }
                    )
            }
            , he = I => {
                r(K => K.filter(B => B.id !== I)),
                    He.del(`/people/${I}`).catch(() => { }
                    )
            }
            , oe = I => {
                r(K => K.map(B => B.id === v.pid ? {
                    ...B,
                    cards: B.cards.filter(U => C(U) !== I)
                } : B)),
                    j()
            }
            , te = n.reduce((I, K) => I + K.cards.length, 0)
            , P = n.reduce((I, K) => I + K.cards.filter(B => yt(B).left > 0 && yt(B).state !== "expired").length, 0)
            , A = n.reduce((I, K) => I + K.cards.filter(B => {
                const U = yt(B);
                return U.left <= 0 || U.state === "expired"
            }
            ).length, 0)
            , { toss: Y } = jd(e);
        return i.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: 18,
                maxWidth: 680
            },
            children: [d && i.jsx(uh, {
                item: d,
                onUndo: () => {
                    d.restore(),
                        m(null)
                }
                ,
                onClose: () => m(null)
            }), c && i.jsx(Qh, {
                ...c,
                onClose: () => u(null)
            }), l === "bank" && i.jsx(Gh, {
                onAdd: R,
                onClose: () => a(null)
            }), l === "card" && i.jsx(Zh, {
                pN: T == null ? void 0 : T.name,
                bN: v.bn,
                onAdd: X,
                onClose: () => a(null)
            }), i.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 11
                },
                children: [o.length > 1 && i.jsx("button", {
                    onClick: j,
                    style: {
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        ...ne(e, .04),
                        color: e.t2,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: `1px solid ${e.b1}`,
                        flexShrink: 0
                    },
                    children: i.jsx(M.Left, {})
                }), i.jsxs("div", {
                    style: {
                        flex: 1
                    },
                    children: [i.jsx("h1", {
                        style: {
                            fontSize: 22,
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.15
                        },
                        children: v.v === "p" ? "Kartalar" : v.v === "b" ? T == null ? void 0 : T.name : v.bn
                    }), i.jsx("p", {
                        style: {
                            fontSize: 12,
                            color: e.t3,
                            marginTop: 2
                        },
                        children: v.v === "p" ? `${n.length} shaxs · ${te} karta` : v.v === "b" ? `${_(T).length} ta bank` : `${F.length} ta karta`
                    })]
                }), v.v === "p" && i.jsx(Z, {
                    v: h ? "ghost" : "primary",
                    sz: "sm",
                    onClick: () => {
                        g(!h),
                            S("")
                    }
                    ,
                    children: h ? "Bekor" : i.jsxs(i.Fragment, {
                        children: [i.jsx(M.Plus, {
                            s: 12
                        }), "Shaxs"]
                    })
                }), v.v === "c" && i.jsxs(Z, {
                    sz: "sm",
                    onClick: I => {
                        $t(I),
                            a("card")
                    }
                    ,
                    children: [i.jsx(M.Plus, {
                        s: 12
                    }), "Karta"]
                })]
            }), v.v === "p" && i.jsxs(i.Fragment, {
                children: [i.jsxs("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(3,1fr)",
                        gap: 9
                    },
                    children: [i.jsx(be, {
                        label: "Kartalar",
                        value: String(te),
                        color: e.acc
                    }), i.jsx(be, {
                        label: "Tayyor",
                        value: String(P),
                        color: P ? e.ok : e.t3
                    }), i.jsx(be, {
                        label: "Tugagan",
                        value: String(A),
                        color: A ? e.err : e.t3
                    })]
                }), h && i.jsxs("div", {
                    style: {
                        ...ne(e, .05),
                        borderRadius: 12,
                        padding: 14,
                        display: "flex",
                        flexDirection: "column",
                        gap: 9,
                        border: "1px solid rgba(255,159,10,0.18)"
                    },
                    children: [i.jsxs("div", {
                        style: {
                            display: "flex",
                            gap: 9
                        },
                        children: [i.jsx("input", {
                            value: f,
                            onChange: I => x(I.target.value),
                            placeholder: "Islomov Mansur",
                            autoFocus: !0,
                            onKeyDown: I => I.key === "Enter" && z(),
                            style: {
                                fontWeight: 500
                            }
                        }), i.jsx(Z, {
                            onClick: z,
                            style: {
                                whiteSpace: "nowrap"
                            },
                            children: "Yaratish"
                        })]
                    }), i.jsx(Ot, {
                        msg: y
                    })]
                }), i.jsxs("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 7
                    },
                    children: [n.map(I => {
                        const K = _(I);
                        return i.jsx("div", {
                            "data-item": !0,
                            children: i.jsx(Sr, {
                                label: "Shaxs",
                                onDelete: () => {
                                    const B = document.querySelector(`[data-pid="${I.id}"]`)
                                        , U = n.find(q => q.id === I.id)
                                        , V = n.findIndex(q => q.id === I.id);
                                    Y(B, () => {
                                        he(I.id),
                                            m({
                                                id: Date.now(),
                                                title: "Shaxs o'chirildi",
                                                note: U.name,
                                                restore: () => r(q => {
                                                    const E = [...q];
                                                    return E.splice(Math.min(V, E.length), 0, U),
                                                        E
                                                }
                                                )
                                            })
                                    }
                                    )
                                }
                                ,
                                children: i.jsxs("div", {
                                    "data-row": !0,
                                    "data-pid": I.id,
                                    className: "ho",
                                    onClick: () => k({
                                        v: "b",
                                        pid: I.id
                                    }),
                                    style: {
                                        ...ne(e, .04),
                                        borderRadius: 13,
                                        padding: "12px 14px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 11
                                    },
                                    children: [i.jsx("div", {
                                        style: {
                                            width: 36,
                                            height: 36,
                                            borderRadius: 9,
                                            background: e.s1,
                                            border: `1px solid ${e.b1}`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0
                                        },
                                        children: i.jsx(M.User, {
                                            s: 15,
                                            c: e.t3
                                        })
                                    }), i.jsxs("div", {
                                        style: {
                                            flex: 1,
                                            minWidth: 0
                                        },
                                        children: [i.jsx("p", {
                                            style: {
                                                fontWeight: 600,
                                                fontSize: 13,
                                                letterSpacing: "-0.01em"
                                            },
                                            children: I.name
                                        }), i.jsxs("p", {
                                            style: {
                                                fontSize: 11,
                                                color: e.t3,
                                                marginTop: 2
                                            },
                                            children: [I.cards.length, " karta · ", K.length, " bank"]
                                        })]
                                    }), i.jsxs("div", {
                                        style: {
                                            display: "flex",
                                            marginRight: 3
                                        },
                                        children: [K.slice(0, 3).map((B, U) => i.jsx("div", {
                                            style: {
                                                marginLeft: U ? -5 : 0,
                                                zIndex: 3 - U
                                            },
                                            children: i.jsx(An, {
                                                bid: B.bid,
                                                n: 22
                                            })
                                        }, B.bid)), K.length > 3 && i.jsxs("div", {
                                            style: {
                                                width: 22,
                                                height: 22,
                                                borderRadius: 6,
                                                marginLeft: -5,
                                                ...ne(e, .05),
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: 9,
                                                color: e.t3,
                                                fontWeight: 600
                                            },
                                            children: ["+", K.length - 3]
                                        })]
                                    }), i.jsx(M.Right, {
                                        s: 13,
                                        c: e.t3
                                    })]
                                })
                            })
                        }, I.id)
                    }
                    ), !n.length && i.jsx(On, {
                        art: "folder",
                        title: "Hali shaxs yo'q",
                        note: "Kartalar shaxslar ostiga yig'iladi. Birinchi shaxsni qo'shib boshlang.",
                        action: "Shaxs qo'shish",
                        onAction: () => {
                            g(!0),
                                S("")
                        }
                    })]
                })]
            }), v.v === "b" && T && i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 7
                },
                children: [_(T).map(I => {
                    const K = qr(I.bid);
                    return i.jsx("div", {
                        "data-item": !0,
                        children: i.jsx(Sr, {
                            label: "Bank",
                            onDelete: () => {
                                const B = document.querySelector(`[data-bank="${I.bid}"]`)
                                    , U = [...I.cards]
                                    , V = v.pid;
                                Y(B, () => {
                                    oe(I.n),
                                        m({
                                            id: Date.now(),
                                            title: "Bank o'chirildi",
                                            note: `${I.n} · ${U.length} karta`,
                                            restore: () => r(q => q.map(E => E.id === V ? {
                                                ...E,
                                                cards: [...E.cards, ...U]
                                            } : E))
                                        })
                                }
                                )
                            }
                            ,
                            children: i.jsxs("div", {
                                "data-row": !0,
                                "data-bank": I.bid,
                                className: "ho",
                                onClick: () => k({
                                    v: "c",
                                    pid: v.pid,
                                    bn: I.n
                                }),
                                style: {
                                    ...ne(e, .04),
                                    borderRadius: 13,
                                    padding: "12px 14px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 13
                                },
                                children: [i.jsx(An, {
                                    bid: I.bid,
                                    n: 42
                                }), i.jsxs("div", {
                                    style: {
                                        flex: 1
                                    },
                                    children: [i.jsx("p", {
                                        style: {
                                            fontWeight: 600,
                                            fontSize: 13,
                                            letterSpacing: "-0.01em"
                                        },
                                        children: I.n
                                    }), i.jsx("div", {
                                        style: {
                                            height: 2,
                                            background: e.b1,
                                            borderRadius: 1,
                                            marginTop: 6,
                                            width: 80
                                        },
                                        children: i.jsx("div", {
                                            style: {
                                                height: "100%",
                                                borderRadius: 1,
                                                background: K.c,
                                                width: `${I.cards.filter(B => yt(B).left > 0).length / I.cards.length * 100}%`,
                                                transition: "width .4s"
                                            }
                                        })
                                    })]
                                }), i.jsxs("div", {
                                    style: {
                                        textAlign: "right",
                                        flexShrink: 0
                                    },
                                    children: [i.jsxs("p", {
                                        style: {
                                            fontSize: 11,
                                            color: e.ok,
                                            fontWeight: 600
                                        },
                                        children: [I.cards.filter(B => yt(B).left > 0).length, " tayyor"]
                                    }), i.jsxs("p", {
                                        style: {
                                            fontSize: 10,
                                            color: e.t3,
                                            marginTop: 1
                                        },
                                        children: [I.cards.length, " ta"]
                                    })]
                                }), i.jsx(M.Right, {
                                    s: 13,
                                    c: e.t3
                                })]
                            })
                        })
                    }, I.bid)
                }
                ), !_(T).length && i.jsx(On, {
                    art: "bank",
                    title: "Bank yo'q",
                    note: `${T.name} uchun birinchi bankni qo'shing, keyin kartalarni kiritasiz.`,
                    action: "Bank qo'shish",
                    onAction: I => {
                        $t(I),
                            a("bank")
                    }
                }), _(T).length > 0 && i.jsxs("button", {
                    onClick: I => {
                        $t(I),
                            a("bank")
                    }
                    ,
                    style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        padding: "12px",
                        borderRadius: 13,
                        border: `1px dashed ${e.b2}`,
                        background: "transparent",
                        color: e.t2,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        fontSize: 12,
                        fontWeight: 500,
                        transition: "all .18s"
                    },
                    onMouseEnter: I => {
                        I.currentTarget.style.background = e.s2,
                            I.currentTarget.style.color = e.t1
                    }
                    ,
                    onMouseLeave: I => {
                        I.currentTarget.style.background = "transparent",
                            I.currentTarget.style.color = e.t2
                    }
                    ,
                    children: [i.jsx(M.Plus, {
                        s: 13,
                        c: "currentColor"
                    }), "Bank qo'shish"]
                })]
            }), v.v === "c" && i.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 7
                },
                children: [F.map(I => {
                    var L;
                    const K = ((L = I.num) == null ? void 0 : L.replace(/\s/g, "").slice(-4)) || "????"
                        , B = yt(I)
                        , U = qh(e)[B.state]
                        , V = B.state === "limit" || B.state === "expired"
                        , q = !sc.has(I.id);
                    V && q && sc.add(I.id);
                    const E = V && q;
                    return i.jsx("div", {
                        "data-item": !0,
                        children: i.jsx(Sr, {
                            label: "Karta",
                            onDelete: () => {
                                const O = document.querySelector(`[data-card="${I.id}"]`)
                                    , H = {
                                        ...I
                                    }
                                    , J = v.pid;
                                Y(O, () => {
                                    G(I.id),
                                        m({
                                            id: Date.now(),
                                            title: "Karta o'chirildi",
                                            note: `•••• ${K}`,
                                            restore: () => r(ve => ve.map(ye => ye.id === J ? {
                                                ...ye,
                                                cards: [...ye.cards, H]
                                            } : ye))
                                        })
                                }
                                )
                            }
                            ,
                            children: i.jsx(Vh, {
                                card: I,
                                children: i.jsxs("div", {
                                    "data-row": !0,
                                    "data-card": I.id,
                                    className: `${b === I.id ? "land " : ""}${E ? "jolt " : ""}`,
                                    style: {
                                        ...ne(e, .04),
                                        borderRadius: 13,
                                        padding: "12px 14px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 11,
                                        position: "relative",
                                        overflow: "hidden",
                                        transformStyle: "preserve-3d"
                                    },
                                    children: [b === I.id && i.jsx("span", {
                                        className: "sheen",
                                        style: {
                                            position: "absolute",
                                            top: 0,
                                            bottom: 0,
                                            left: 0,
                                            width: "48%",
                                            background: "linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent)",
                                            pointerEvents: "none",
                                            zIndex: 2
                                        }
                                    }), V && i.jsx(Xh, {
                                        text: B.state === "limit" ? "Limit" : "Eskirgan",
                                        tone: B.state === "limit" ? e.err : e.t3,
                                        animate: E
                                    }), V && i.jsx("span", {
                                        className: E ? "dim" : void 0,
                                        style: {
                                            position: "absolute",
                                            inset: 0,
                                            zIndex: 5,
                                            pointerEvents: "none",
                                            background: e.id === "light" ? "rgba(244,245,247,0.55)" : "rgba(8,8,10,0.5)"
                                        }
                                    }), i.jsx("span", {
                                        style: {
                                            opacity: V ? .5 : 1,
                                            filter: V ? "grayscale(.7)" : "none",
                                            transition: "all .4s",
                                            display: "block",
                                            flexShrink: 0
                                        },
                                        children: i.jsx(An, {
                                            bid: I.bankId,
                                            n: 38
                                        })
                                    }), i.jsxs("div", {
                                        style: {
                                            flex: 1,
                                            minWidth: 0,
                                            opacity: V ? .55 : 1,
                                            transition: "opacity .4s"
                                        },
                                        children: [i.jsxs("p", {
                                            style: {
                                                fontFamily: "monospace",
                                                fontSize: 13,
                                                fontWeight: 700,
                                                letterSpacing: "0.5px"
                                            },
                                            children: ["•••• ", K]
                                        }), i.jsx("p", {
                                            style: {
                                                fontSize: 11,
                                                color: e.t3,
                                                marginTop: 2,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap"
                                            },
                                            children: I.name
                                        }), i.jsxs("div", {
                                            style: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 8,
                                                marginTop: 6
                                            },
                                            children: [i.jsx(Kh, {
                                                used: B.used,
                                                cap: B.cap,
                                                tone: U.tone,
                                                dead: V
                                            }), i.jsx("span", {
                                                style: {
                                                    fontFamily: "'SF Mono',monospace",
                                                    fontSize: 10.5,
                                                    color: V ? e.t4 : U.tone,
                                                    fontWeight: 600
                                                },
                                                children: B.state === "expired" ? "—" : `${B.left} qoldi`
                                            })]
                                        })]
                                    }), i.jsxs("div", {
                                        style: {
                                            textAlign: "right",
                                            flexShrink: 0,
                                            opacity: V ? .55 : 1
                                        },
                                        children: [i.jsx("p", {
                                            style: {
                                                fontFamily: "monospace",
                                                fontSize: 12,
                                                fontWeight: 700,
                                                color: B.state === "soon" ? e.warn : B.state === "expired" ? e.err : e.t1
                                            },
                                            children: I.exp
                                        }), i.jsxs("span", {
                                            style: {
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: 4,
                                                marginTop: 5
                                            },
                                            children: [i.jsx("span", {
                                                style: {
                                                    width: 6,
                                                    height: 6,
                                                    borderRadius: "50%",
                                                    background: U.tone,
                                                    boxShadow: V ? "none" : `0 0 6px ${U.tone}66`
                                                }
                                            }), i.jsx("span", {
                                                style: {
                                                    fontSize: 9.5,
                                                    color: U.tone,
                                                    fontWeight: 600,
                                                    letterSpacing: "0.04em"
                                                },
                                                children: U.short
                                            })]
                                        })]
                                    })]
                                })
                            })
                        })
                    }, I.id)
                }
                ), !F.length && i.jsx(On, {
                    art: "card",
                    title: "Karta yo'q",
                    note: `${v.bn} bankiga hali karta biriktirilmagan.`,
                    action: "Karta qo'shish",
                    onAction: I => {
                        $t(I),
                            a("card")
                    }
                })]
            })]
        })
    }
    , e0 = ({ n: e = 17, c: t = "currentColor", filled: n }) => i.jsx("svg", {
        width: e,
        height: e,
        viewBox: "0 0 24 24",
        fill: n ? t : "none",
        stroke: t,
        strokeWidth: "1.6",
        strokeLinejoin: "round",
        children: i.jsx("path", {
            d: "M12 2.2c.7 4.4 2.7 6.4 7.1 7.1-4.4.7-6.4 2.7-7.1 7.1-.7-4.4-2.7-6.4-7.1-7.1 4.4-.7 6.4-2.7 7.1-7.1z",
            transform: "translate(0,2.6)"
        })
    })
    , t0 = ({ onRefresh: e, children: t }) => {
        const n = D()
            , [r, o] = w.useState(0)
            , [s, l] = w.useState("idle")
            , a = w.useRef(0)
            , c = w.useRef(!1)
            , u = w.useRef(null)
            , h = 74
            , g = 122;
        w.useEffect(() => {
            const j = u.current;
            if (!j)
                return;
            const C = () => (window.scrollY || document.documentElement.scrollTop || 0) <= 0
                , _ = z => {
                    !C() || s === "load" || s === "done" || (a.current = z.touches[0].clientY,
                        c.current = !0)
                }
                , F = z => {
                    if (!c.current)
                        return;
                    const R = z.touches[0].clientY - a.current;
                    if (R <= 0) {
                        o(0),
                            l("idle");
                        return
                    }
                    if (!C()) {
                        c.current = !1,
                            o(0);
                        return
                    }
                    z.preventDefault();
                    const X = Math.min(g, Math.pow(R, .82) * 1.25)
                        , G = s === "ready";
                    o(X);
                    const he = X >= h;
                    he && !G && W.press(),
                        l(he ? "ready" : "pull")
                }
                , T = () => {
                    c.current && (c.current = !1,
                        r >= h ? (o(0),
                            l("load"),
                            W.soft(),
                            setTimeout(() => {
                                e == null || e(),
                                    l("done"),
                                    W.ok()
                            }
                                , 900),
                            setTimeout(() => l("idle"), 1450)) : (o(0),
                                l("idle")))
                }
                ;
            return j.addEventListener("touchstart", _, {
                passive: !0
            }),
                j.addEventListener("touchmove", F, {
                    passive: !1
                }),
                j.addEventListener("touchend", T),
                j.addEventListener("touchcancel", T),
                () => {
                    j.removeEventListener("touchstart", _),
                        j.removeEventListener("touchmove", F),
                        j.removeEventListener("touchend", T),
                        j.removeEventListener("touchcancel", T)
                }
        }
            , [r, s, e]);
        const f = Math.min(1, r / h)
            , x = s === "ready"
            , y = s === "load"
            , S = s === "done"
            , b = y || S
            , p = b ? 62 : r
            , d = 17
            , m = 2 * Math.PI * d
            , v = 44
            , k = S ? n.ok : x || y ? n.acc : n.t3;
        return i.jsxs("div", {
            ref: u,
            style: {
                position: "relative"
            },
            children: [i.jsx("div", {
                style: {
                    height: p,
                    overflow: "hidden",
                    position: "relative",
                    transition: s === "idle" || b ? "height .42s cubic-bezier(.2,.9,.25,1)" : "none"
                },
                children: i.jsxs("div", {
                    style: {
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 8,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 7
                    },
                    children: [i.jsxs("span", {
                        style: {
                            position: "relative",
                            width: v,
                            height: v,
                            display: "block",
                            transform: `scale(${b ? 1 : .72 + f * .28})`,
                            transition: s === "idle" ? "transform .3s" : "none"
                        },
                        children: [S && i.jsx("span", {
                            className: "ringOut",
                            style: {
                                position: "absolute",
                                inset: 0,
                                borderRadius: "50%",
                                border: `1.5px solid ${n.ok}`
                            }
                        }), i.jsx("span", {
                            className: y ? "arcSpin" : void 0,
                            style: {
                                position: "absolute",
                                inset: 0,
                                display: "block"
                            },
                            children: i.jsxs("svg", {
                                width: v,
                                height: v,
                                style: {
                                    transform: "rotate(-90deg)",
                                    display: "block"
                                },
                                children: [i.jsx("circle", {
                                    cx: v / 2,
                                    cy: v / 2,
                                    r: d,
                                    fill: "none",
                                    stroke: n.b1,
                                    strokeWidth: "2"
                                }), i.jsx("circle", {
                                    cx: v / 2,
                                    cy: v / 2,
                                    r: d,
                                    fill: "none",
                                    stroke: k,
                                    strokeWidth: "2",
                                    strokeLinecap: "round",
                                    strokeDasharray: y ? `${m * .28} ${m}` : m,
                                    strokeDashoffset: y || S ? 0 : m * (1 - f),
                                    style: {
                                        transition: s === "idle" ? "stroke-dashoffset .3s, stroke .3s" : "stroke .3s"
                                    }
                                })]
                            })
                        }), i.jsx("span", {
                            style: {
                                position: "absolute",
                                inset: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            },
                            children: S ? i.jsx("svg", {
                                width: "19",
                                height: "19",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: n.ok,
                                strokeWidth: "2.6",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: i.jsx("path", {
                                    className: "ckDraw",
                                    d: "M20 6L9 17l-5-5"
                                })
                            }) : i.jsx("span", {
                                className: y ? "breath" : x ? "starPop" : void 0,
                                style: {
                                    color: k,
                                    display: "flex",
                                    filter: x || y ? `drop-shadow(0 0 9px ${n.accSub})` : "none",
                                    transform: `rotate(${f * 90}deg)`,
                                    transition: s === "idle" ? "transform .3s" : "none"
                                },
                                children: i.jsx(e0, {
                                    n: 19,
                                    c: "currentColor",
                                    filled: x || y
                                })
                            }, x || y ? "on" : "off")
                        })]
                    }), i.jsxs("span", {
                        style: {
                            position: "relative",
                            height: 12,
                            width: 150,
                            overflow: "hidden",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        },
                        children: [i.jsx("span", {
                            style: {
                                fontSize: 9.5,
                                fontWeight: 700,
                                letterSpacing: "0.16em",
                                textTransform: "uppercase",
                                color: S ? n.ok : x || y ? n.acc : n.t4,
                                opacity: f > .2 || b ? 1 : 0,
                                transition: "opacity .2s, color .25s",
                                whiteSpace: "nowrap"
                            },
                            children: S ? "Yangilandi" : y ? "Yangilanmoqda" : x ? "Qo'yib yuboring" : "Torting"
                        }), y && i.jsx("span", {
                            className: "sweep",
                            style: {
                                position: "absolute",
                                top: 0,
                                bottom: 0,
                                left: 0,
                                width: "45%",
                                background: `linear-gradient(90deg,transparent,${n.accSub},transparent)`
                            }
                        })]
                    })]
                })
            }), i.jsx("div", {
                children: t
            })]
        })
    }
    , n0 = ({ onKey: e, onBack: t, dim: n }) => {
        const r = D()
            , [o, s] = w.useState(null)
            , l = ["1", "2", "3", "4", "5", "6", "7", "8", "9", null, "0", "back"];
        return i.jsx("div", {
            style: {
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 11,
                width: "100%",
                maxWidth: 268,
                margin: "0 auto",
                opacity: n ? 0 : 1,
                transform: n ? "translateY(12px)" : "none",
                transition: "opacity .3s, transform .3s",
                pointerEvents: n ? "none" : "auto"
            },
            children: l.map((a, c) => {
                if (a === null)
                    return i.jsx("span", {}, c);
                const u = a === "back"
                    , h = o === c;
                return i.jsx("button", {
                    type: "button",
                    onClick: () => {
                        W.tap(),
                            s(c),
                            setTimeout(() => s(null), 110),
                            u ? t() : e(a)
                    }
                    ,
                    style: {
                        height: 56,
                        borderRadius: 18,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        border: `1px solid ${u ? "transparent" : h ? r.b2 : r.b1}`,
                        background: u ? "transparent" : h ? r.s3 : r.s1,
                        transform: h ? "scale(.92)" : "none",
                        fontFamily: "'SF Mono','Fira Code',monospace",
                        fontSize: 23,
                        fontWeight: 600,
                        color: u ? r.t3 : r.t1,
                        letterSpacing: "-0.02em",
                        transition: "transform .13s cubic-bezier(.2,0,0,1), background .13s, border-color .13s",
                        WebkitTapHighlightColor: "transparent",
                        touchAction: "manipulation",
                        userSelect: "none",
                        outline: "none"
                    },
                    children: u ? i.jsxs("svg", {
                        width: "22",
                        height: "22",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: r.t3,
                        strokeWidth: "1.7",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: [i.jsx("path", {
                            d: "M20 5.5H9.4L3 12l6.4 6.5H20a1.5 1.5 0 001.5-1.5V7A1.5 1.5 0 0020 5.5z"
                        }), i.jsx("path", {
                            d: "M17 9.5l-5 5M12 9.5l5 5"
                        })]
                    }) : a
                }, c)
            }
            )
        })
    }
    , r0 = ({ codes: e, onJoin: t }) => {
        const n = D()
            , [r, o] = w.useState("channel")
            , [s, l] = w.useState("idle")
            , [a, c] = w.useState("")
            , [u, h] = w.useState("")
            , [g, f] = w.useState(!1)
            , [x, y] = w.useState("")
            , [S, b] = w.useState("")
            , [p, d] = w.useState(!1)
            , [m, v] = w.useState(!1)
            , k = () => {
                l("wait"),
                    W.tap(),
                    setTimeout(() => {
                        l("ok"),
                            W.ok(),
                            setTimeout(() => o("pin"), 900)
                    }
                        , 1300)
            }
            , j = T => {
                if (a.length >= 4)
                    return;
                const z = a + T;
                c(z),
                    b(""),
                    !(z.length < 4) && setTimeout(() => {
                        g ? z === u ? (W.ok(),
                            o("code"),
                            c(z)) : (W.err(),
                                b("Kodlar mos kelmadi"),
                                d(!0),
                                f(!1),
                                h(""),
                                setTimeout(() => {
                                    d(!1),
                                        c("")
                                }
                                    , 540)) : (W.select(),
                                        h(z),
                                        c(""),
                                        f(!0))
                    }
                        , 170)
            }
            , C = () => {
                const T = x.trim().toUpperCase()
                    , z = e.find(R => R.code === T);
                if (!z) {
                    W.err(),
                        b("Bunday kod topilmadi"),
                        d(!0),
                        setTimeout(() => d(!1), 540);
                    return
                }
                W.ok(),
                    v(!0),
                    b(""),
                    setTimeout(() => t(z, u || a), 1500)
            }
            , _ = T => {
                const z = T.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 15);
                return ["PLX", ...(z.startsWith("PLX") ? z.slice(3) : z).match(/.{1,4}/g) || []].join("-")
            }
            , F = ({ n: T, title: z, note: R }) => i.jsxs("div", {
                style: {
                    textAlign: "center",
                    marginBottom: 22
                },
                children: [i.jsx("div", {
                    style: {
                        display: "flex",
                        justifyContent: "center",
                        gap: 7,
                        marginBottom: 18
                    },
                    children: [1, 2, 3].map(X => i.jsx("span", {
                        style: {
                            width: X === T ? 22 : 7,
                            height: 7,
                            borderRadius: 4,
                            background: X < T ? n.ok : X === T ? n.acc : n.b2,
                            transition: "all .34s cubic-bezier(.3,1.2,.3,1)"
                        }
                    }, X))
                }), i.jsx("h1", {
                    style: {
                        fontSize: 22,
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.15
                    },
                    children: z
                }), i.jsx("p", {
                    style: {
                        fontSize: 13,
                        color: S ? n.err : n.t3,
                        marginTop: 7,
                        lineHeight: 1.5
                    },
                    children: S || R
                })]
            });
        return i.jsxs("div", {
            style: {
                position: "fixed",
                inset: 0,
                zIndex: 9800,
                overflow: "hidden",
                background: n.bgCss,
                display: "flex",
                flexDirection: "column",
                padding: "calc(28px + env(safe-area-inset-top,0px)) 20px calc(24px + env(safe-area-inset-bottom,0px))"
            },
            children: [i.jsx("span", {
                style: {
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background: n.id === "light" ? "radial-gradient(ellipse 70% 45% at 50% 20%, rgba(16,19,26,0.05) 0%, transparent 60%)" : `radial-gradient(ellipse 70% 45% at 50% 20%, ${n.acc}1c 0%, transparent 60%)`
                }
            }), i.jsx("p", {
                style: {
                    textAlign: "center",
                    fontSize: 10,
                    fontWeight: 700,
                    color: n.t3,
                    letterSpacing: "0.26em",
                    textTransform: "uppercase",
                    marginBottom: 26
                },
                children: "PremoLux"
            }), i.jsxs("div", {
                style: {
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    minHeight: 0
                },
                children: [r === "channel" && i.jsxs("div", {
                    className: "stepIn",
                    children: [i.jsx(F, {
                        n: 1,
                        title: "Kanalga obuna bo'ling",
                        note: "Yangilanishlar va e'lonlar shu kanalda chiqadi. Obuna majburiy."
                    }), i.jsx("div", {
                        style: {
                            ...ne(n, .05),
                            borderRadius: 18,
                            padding: "18px 16px",
                            marginBottom: 14
                        },
                        children: i.jsxs("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 13
                            },
                            children: [i.jsx("span", {
                                style: {
                                    width: 46,
                                    height: 46,
                                    borderRadius: 15,
                                    flexShrink: 0,
                                    background: n.accSub,
                                    border: `1px solid ${n.accBd}`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                },
                                children: i.jsx("svg", {
                                    width: "21",
                                    height: "21",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: n.acc,
                                    strokeWidth: "1.7",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: i.jsx("path", {
                                        d: "M21 3L10.5 13.5M21 3l-6.5 18-4-8-8-4z"
                                    })
                                })
                            }), i.jsxs("div", {
                                style: {
                                    flex: 1,
                                    minWidth: 0
                                },
                                children: [i.jsx("p", {
                                    style: {
                                        fontSize: 15,
                                        fontWeight: 700,
                                        letterSpacing: "-0.01em"
                                    },
                                    children: CHANNEL
                                }), i.jsx("p", {
                                    style: {
                                        fontSize: 12,
                                        color: n.t3,
                                        marginTop: 2
                                    },
                                    children: "Rasmiy kanal"
                                })]
                            }), s === "ok" && i.jsx("span", {
                                className: "tick2",
                                children: i.jsx(M.Check, {
                                    s: 20,
                                    c: n.ok
                                })
                            })]
                        })
                    }), i.jsx("a", {
                        href: `https://t.me/${CHANNEL.replace("@", "")}`,
                        target: "_blank",
                        rel: "noreferrer",
                        style: {
                            textDecoration: "none",
                            display: "block",
                            marginBottom: 9
                        },
                        children: i.jsx(Z, {
                            v: "secondary",
                            full: !0,
                            sz: "lg",
                            children: "Kanalni ochish"
                        })
                    }), i.jsx(Z, {
                        full: !0,
                        sz: "lg",
                        onClick: k,
                        disabled: s !== "idle",
                        children: s === "wait" ? i.jsxs(i.Fragment, {
                            children: [i.jsx(M.Spin, {
                                s: 14,
                                c: n.accTxt
                            }), "Tekshirilmoqda"]
                        }) : s === "ok" ? i.jsxs(i.Fragment, {
                            children: [i.jsx(M.Check, {
                                s: 14,
                                c: n.accTxt
                            }), "Tasdiqlandi"]
                        }) : "Obuna bo'ldim"
                    })]
                }), r === "pin" && i.jsxs("div", {
                    className: "stepIn",
                    children: [i.jsx(F, {
                        n: 2,
                        title: g ? "Kodni takrorlang" : "Kod yarating",
                        note: g ? "Eslab qolish uchun yana bir marta" : "Panelni himoyalash uchun 4 xonali kod"
                    }), i.jsx("div", {
                        className: p ? "shakeX" : void 0,
                        style: {
                            position: "relative",
                            height: 48,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: 24
                        },
                        children: [0, 1, 2, 3].map(T => {
                            const z = a.length > T;
                            return i.jsx("span", {
                                style: {
                                    width: 15,
                                    height: 15,
                                    borderRadius: "50%",
                                    margin: "0 13px",
                                    background: z ? p ? n.err : n.acc : "transparent",
                                    border: `1.6px solid ${z ? p ? n.err : n.acc : n.b2}`,
                                    boxShadow: z && !p ? `0 0 12px ${n.acc}55` : "none",
                                    transition: "all .2s"
                                },
                                children: z && i.jsx("span", {
                                    className: "dotIn",
                                    style: {
                                        display: "block",
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "50%"
                                    }
                                })
                            }, T)
                        }
                        )
                    }), i.jsx(n0, {
                        onKey: j,
                        onBack: () => c(T => T.slice(0, -1))
                    })]
                }), r === "code" && i.jsx("div", {
                    className: "stepIn",
                    children: m ? i.jsxs("div", {
                        style: {
                            textAlign: "center"
                        },
                        children: [i.jsx("span", {
                            className: "sealPop",
                            style: {
                                width: 74,
                                height: 74,
                                borderRadius: "50%",
                                margin: "0 auto 20px",
                                background: `${n.ok}22`,
                                border: `2px solid ${n.ok}`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                boxShadow: `0 0 40px ${n.ok}55`
                            },
                            children: i.jsx("svg", {
                                width: "32",
                                height: "32",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: n.ok,
                                strokeWidth: "2.6",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: i.jsx("path", {
                                    className: "ckLine",
                                    d: "M20 6L9 17l-5-5"
                                })
                            })
                        }), i.jsx("h1", {
                            style: {
                                fontSize: 22,
                                fontWeight: 800,
                                letterSpacing: "-0.03em"
                            },
                            children: "Xush kelibsiz!"
                        }), i.jsx("p", {
                            style: {
                                fontSize: 13,
                                color: n.t3,
                                marginTop: 7
                            },
                            children: "Panel ochilmoqda…"
                        })]
                    }) : i.jsxs(i.Fragment, {
                        children: [i.jsx(F, {
                            n: 3,
                            title: "Taklif kodini kiriting",
                            note: "Kodni sizni taklif qilgan odam beradi."
                        }), i.jsx("div", {
                            className: p ? "shakeX" : void 0,
                            style: {
                                marginBottom: 14
                            },
                            children: i.jsx("input", {
                                value: x,
                                onChange: T => y(_(T.target.value)),
                                placeholder: "PLX-XXXX-XXXX-XXXX",
                                autoCapitalize: "characters",
                                autoFocus: !0,
                                onKeyDown: T => T.key === "Enter" && C(),
                                style: {
                                    fontFamily: "'SF Mono','Fira Code',monospace",
                                    fontSize: 17,
                                    fontWeight: 700,
                                    textAlign: "center",
                                    letterSpacing: "1.4px",
                                    padding: "15px 12px",
                                    borderColor: p ? n.err : void 0
                                }
                            })
                        }), i.jsx(Z, {
                            full: !0,
                            sz: "lg",
                            onClick: C,
                            disabled: x.replace(/[^A-Z0-9]/g, "").length < 15,
                            children: "Tasdiqlash"
                        }), i.jsxs("p", {
                            style: {
                                textAlign: "center",
                                fontSize: 11.5,
                                color: n.t4,
                                marginTop: 14,
                                lineHeight: 1.5
                            },
                            children: ["Kodingiz yo'q bo'lsa ", CHANNEL, " ga murojaat qiling"]
                        })]
                    })
                })]
            })]
        })
    }
    ;
function i0() {
    const [e, t] = w.useState("amoled")
        , [n, r] = w.useState("premium")
        , [o, s] = w.useState(!0)
        , [l, a] = w.useState(null)
        , [c, u] = w.useState(!1)
        , [h, g] = w.useState(0)
        , [f, x] = w.useState(0)
        , [y, S] = w.useState("")
        , [b, p] = w.useState([{
            id: 1,
            username: "",
            connected: !1,
            active: 0,
            maxLogins: 15,
            online: !1
        }, {
            id: 2,
            username: "",
            connected: !1,
            active: 0,
            maxLogins: 15,
            online: !1
        }, {
            id: 3,
            username: "",
            connected: !1,
            active: 0,
            maxLogins: 15,
            online: !1
        }])
        , [d, m] = w.useState([])
        , [v, k] = w.useState("owner")
        , [j, C] = w.useState([])
        , [_, F] = w.useState([])
        , [T, z] = w.useState([])
        , [R, X] = w.useState([])
        , [G, he] = w.useState({
            streams: 8,
            retry: 1,
            cardCap: 3,
            pin: !1,
            lockAfter: 5,
            maskPan: !0,
            nOk: !0,
            nLimit: !0,
            nErr: !0,
            daily: !1,
            dailyAt: 21,
            haptic: !0,
            calm: !1
        })
        , te = {
            account: y,
            setAccount: S,
            bots: b,
            setBots: p,
            people: d,
            setPeople: m,
            cfg: G,
            setCfg: he,
            role: v,
            setRole: k,
            partners: T,
            setPartners: z,
            workers: R,
            setWorkers: X,
            pin: l,
            setPin: a,
            codes: j,
            setCodes: C,
            hist: _,
            setHist: F,
            bump: () => {
                const q = Hs()
                    , E = new Date().getHours();
                F(L => {
                    const O = L.findIndex(ve => ve.d === q);
                    if (O < 0) {
                        const ve = Array(24).fill(0);
                        return ve[E] = 1,
                            [...L, {
                                d: q,
                                n: 1,
                                h: ve
                            }].slice(-120)
                    }
                    const H = [...L]
                        , J = [...H[O].h];
                    return J[E] = (J[E] || 0) + 1,
                        H[O] = {
                            ...H[O],
                            n: H[O].n + 1,
                            h: J
                        },
                        H
                }
                )
            }
        }
        , [P, A] = w.useState([])
        , Y = ({ kind: q = "info", title: E, note: L, ms: O = 2600 }) => A(H => [...H.slice(-2), {
            id: Date.now() + Math.random(),
            kind: q,
            title: E,
            note: L,
            ms: O
        }])
        , ie = q => A(E => E.filter(L => L.id !== q));
    w.useEffect(() => {
        var q, E, L, O, H, J;
        try {
            (L = (E = (q = window.Telegram) == null ? void 0 : q.WebApp) == null ? void 0 : E.expand) == null || L.call(E),
                (J = (H = (O = window.Telegram) == null ? void 0 : O.WebApp) == null ? void 0 : H.ready) == null || J.call(H)
        } catch { }
    }
        , []);
    const [I, K] = w.useState(null);
    w.useEffect(() => {
        (async () => {
            var q;
            try {
                await He.post("/auth/verify", {}).catch(O => {
                    O.code === "NETWORK" && K(O)
                }
                );
                const E = localStorage.getItem("premolux_v1")
                    , L = E ? JSON.parse(E) : null;
                L && (L.account !== void 0 && S(L.account),
                    L.bots && p(L.bots),
                    L.people && m(L.people),
                    L.cfg && (he(O => ({
                        ...O,
                        ...L.cfg
                    })),
                        bd(L.cfg.haptic !== !1)),
                    L.role && k(L.role),
                    L.partners && z(L.partners),
                    L.workers && X(L.workers),
                    L.codes && C(L.codes),
                    (q = L.hist) != null && q.length && F(L.hist),
                    L.themeId && t(L.themeId),
                    L.pin && a(L.pin))
            } catch { }
            u(!0);
            try {
                const E = await He.get("/people");
                Array.isArray(E) && m(E)
            } catch { }
        }
        )()
    }
        , []),
        w.useEffect(() => {
            if (!c)
                return;
            const q = setTimeout(() => {
                try {
                    localStorage.setItem("premolux_v1", JSON.stringify({
                        account: y,
                        bots: b,
                        people: d,
                        cfg: G,
                        role: v,
                        partners: T,
                        workers: R,
                        themeId: e,
                        pin: l,
                        codes: j,
                        hist: _
                    }))
                } catch { }
            }
                , 350);
            return () => clearTimeout(q)
        }
            , [c, y, b, d, G, v, T, R, e, l, j]);
    const B = ["premium", "bots", "cards", "team", "stats", "profile"];
    w.useEffect(() => {
        v === "worker" && (n === "bots" || n === "team") && r("premium")
    }
        , [v]);
    const U = q => {
        q !== n && (g(B.indexOf(q) > B.indexOf(n) ? 1 : -1),
            r(q))
    }
        , V = vd[e];
    return c ? i.jsx(Ds.Provider, {
        value: V,
        children: i.jsx(kd.Provider, {
            value: te,
            children: i.jsxs(wd.Provider, {
                value: Y,
                children: [i.jsx(Ga, {
                    theme: V
                }), i.jsx(ch, {}), !v && i.jsx(r0, {
                    codes: j,
                    onJoin: (q, E) => {
                        var J, ve, ye;
                        a(E);
                        const L = (ye = (ve = (J = window.Telegram) == null ? void 0 : J.WebApp) == null ? void 0 : ve.initDataUnsafe) == null ? void 0 : ye.user
                            , O = L ? [L.first_name, L.last_name].filter(Boolean).join(" ") : "Yangi foydalanuvchi";
                        C(gn => gn.map(ht => ht.code === q.code ? {
                            ...ht,
                            used: !0,
                            usedBy: O
                        } : ht));
                        const H = L != null && L.id ? String(L.id) : String(7e8 + Math.floor(Math.random() * 99999999));
                        q.kind === "partner" ? (k("partner"),
                            z(gn => [...gn, {
                                id: "me",
                                name: O,
                                tgId: H,
                                share: 10,
                                balance: 0,
                                orders: 0,
                                goal: 2e6,
                                today: 0,
                                week: [0, 0, 0, 0, 0, 0, 0]
                            }])) : (k("worker"),
                                X(gn => [...gn, {
                                    id: "me",
                                    name: O,
                                    tag: "@" + ((L == null ? void 0 : L.username) || "worker"),
                                    parent: q.by,
                                    online: !0,
                                    today: 0,
                                    ok: 100,
                                    last: "hozir",
                                    week: [0, 0, 0, 0, 0, 0, 0]
                                }])),
                            s(!0)
                    }
                }), i.jsx(ah, {
                    list: P,
                    onKill: ie
                }), i.jsxs("div", {
                    className: G.calm ? "calm" : void 0,
                    style: {
                        position: "relative",
                        zIndex: 1,
                        minHeight: "100vh",
                        paddingBottom: 118
                    },
                    children: [i.jsx("main", {
                        className: o ? "wake" : void 0,
                        style: {
                            padding: "14px 18px 18px",
                            maxWidth: 720,
                            margin: "0 auto"
                        },
                        children: i.jsx(t0, {
                            onRefresh: () => x(q => q + 1),
                            children: i.jsxs("div", {
                                className: `${h === 0 ? "u" : h > 0 ? "slideL" : "slideR"} stg`,
                                style: {
                                    paddingTop: 12
                                },
                                children: [n === "premium" && i.jsx(hh, {
                                    goto: r
                                }), n === "bots" && i.jsx(Oh, {}), n === "cards" && i.jsx(Jh, {}), n === "team" && i.jsx(zh, {}), n === "stats" && i.jsx(Rh, {}), n === "profile" && i.jsx(nh, {
                                    themeId: e,
                                    setThemeId: t
                                })]
                            }, n + "-" + f)
                        })
                    }), i.jsx(Bh, {
                        page: n,
                        setPage: U
                    })]
                })]
            })
        })
    }) : i.jsxs(Ds.Provider, {
        value: V,
        children: [i.jsx(Ga, {
            theme: V
        }), i.jsx("div", {
            style: {
                position: "fixed",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            },
            children: i.jsx("span", {
                className: "lockPulse",
                style: {
                    width: 54,
                    height: 54,
                    borderRadius: 18,
                    background: V.s2,
                    border: `1px solid ${V.b1}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                },
                children: i.jsx(M.Lock, {
                    s: 22,
                    c: V.acc
                })
            })
        })]
    })
}
Ko.createRoot(document.getElementById("root")).render(i.jsx(Ad.StrictMode, {
    children: i.jsx(i0, {})
}));
