import MDXComponents from '@theme-original/MDXComponents';
import Video from '@site/src/components/Video';
import WatchOrder from '@site/src/components/WatchOrder';

// Lets every page use <Video id="..." /> and <WatchOrder role="..." /> without an import
export default {...MDXComponents, Video, WatchOrder};
