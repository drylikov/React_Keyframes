// Packages
import React from "react";

type Props = {
  children: any;
  component?: any;
  [frameProp: string]: any;
};

type State = {
  frameNum: number;
};

export function Frame({
  component = "span",
  ...rest
}: {
  children?: any;
  component?: any;
  duration?: number;
  [prop: string]: any;
}) {
  return React.createElement(component, rest);
}

export class Keyframes extends React.Component<Props, State> {
  timer: any;

  constructor(props: Props) {
    super(props);
    this.state = {
      frameNum: 0
    };
  }

  shouldComponentUpdate(nextProps: Props, nextState: State) {
    const { frameNum } = nextState;
    if (this.state.frameNum === frameNum) {
      return false;
    }
    const count = nextProps.children ? nextProps.children.length : 0;
    return frameNum >= 0 && frameNum < count;
  }

  componentDidMount() {
    this.requestNextFrame();
  }

  componentDidUpdate() {
    this.requestNextFrame();
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  render() {
    const frame = this.getFrame();
    if (!frame) {
      return null;
    }

    const { component = "span", children, ...rest } = this.props;

    return React.cloneElement(frame, { component, ...rest, ...frame.props });
  }

  requestNextFrame() {
    this.waitForDelay(() => {
      const frameNum = this.state.frameNum + 1;
      const count = this.props.children ? this.props.children.length : 0;
      if (count <= frameNum) {
        return;
      }

      this.setState({ frameNum });
    });
  }

  waitForDelay(fn: () => void) {
    const currentFrame = this.getFrame();
    if (!currentFrame) {
      return;
    }
    // Defaults duration to 0
    const delay = (currentFrame.props && currentFrame.props.duration) || 0;
    clearTimeout(this.timer);
    this.timer = setTimeout(fn, delay);
  }

  getFrame() {
    return this.props.children ? this.props.children[this.state.frameNum] : undefined;
  }
}
