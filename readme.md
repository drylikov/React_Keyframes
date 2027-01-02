# React keyframes


[![npm version](https://img.shields.io/npm/v/react-keyframes.svg)](https://www.npmjs.com/package/react-keyframes)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
<a href="https://github.com/drylikov/NextGram/actions/workflows/ci.yml"><img src="https://github.com/drylikov/NextGram/actions/workflows/ci.yml/badge.svg" alt="CI"></a>


A React component for creating frame-based animations.

![Demo](https://cloud.githubusercontent.com/assets/775227/14613178/24789406-05d6-11e6-8411-6ee929ae3f3e.gif)

## Install

```bash
npm install react-keyframes
```

Or with Yarn:

```bash
yarn add react-keyframes
```

## Example

The following example renders the contents of `frames` one at a time every `500 ms`:

```jsx
import { Keyframes, Frame } from "react-keyframes";

function AnimatedText() {
  return (
    <Keyframes>
      <Frame duration={500}>Hi</Frame>
      <Frame duration={500}>there!</Frame>
      <Frame>Welcome</Frame>
    </Keyframes>
  );
}
```

## API

### `<Keyframes>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `component` | `string \| React.ComponentType` | `"span"` | Element type or React component rendered as the frame container. |
| `children` | `React.ReactElement<FrameProps>[]` | — | Sequence of `<Frame>` elements to step through. |
| `...rest` | `any` | — | Extra props are forwarded to the rendered container component. |

### `<Frame>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `number` | `0` | Delay in milliseconds before advancing to the next frame. |
| `component` | `string \| React.ComponentType` | `"span"` | Overrides the container component for this frame. |
| `children` | `React.ReactNode` | — | Content displayed while this frame is active. |

## Contributing

1. Run the test suite:
   ```bash
   yarn test
   ```
2. Run TypeScript type-checking:
   ```bash
   yarn tsc --noEmit
   ```
3. Open a pull request against the `drylikov` branch.


## License

[MIT](./LICENSE) © [Denis Rylikov](https://github.com/drylikov)
