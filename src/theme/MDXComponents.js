import MDXComponents from '@theme-original/MDXComponents';
import Video from '@site/src/components/Video';

// Lets every page use <Video id="..." /> without an import
export default {...MDXComponents, Video};
