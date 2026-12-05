import {JSDOM} from 'jsdom';
const dom = new JSDOM('<div id=r></div>'); globalThis.window = dom.window; globalThis.document = dom.window.document; globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const React = (await import('react')).default; const {createRoot} = await import('react-dom/client'); const {act} = await import('react-dom/test-utils');
function C({step}) { const [a] = React.useState(0); if (step === 'income') return React.createElement('p', null, 'income'); React.useEffect(() => {}, [step]); return React.createElement('p', null, 'main'); }
class B extends React.Component { state = {e: null}; static getDerivedStateFromError(e) { return {e}; } render() { return this.state.e ? 'CRASHED: ' + this.state.e.message : this.props.children; } }
const root = createRoot(document.getElementById('r'));
console.error = () => {};
await act(async () => root.render(React.createElement(B, null, React.createElement(C, {step: 'income'}))));
await act(async () => root.render(React.createElement(B, null, React.createElement(C, {step: 'main'}))));
console.log(document.getElementById('r').textContent);
