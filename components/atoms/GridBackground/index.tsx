import { useTheme } from "@/utils/useTheme";
import { StyleSheet, View } from "react-native";
import Svg, { Defs, Line, Pattern, Rect } from "react-native-svg";

/**
 * Full-screen grid overlay drawn with SVG.
 * Renders a subtle repeating square grid that respects the current theme.
 * Place it as the first child of a container with `position: "relative"`.
 */
const GridBackground = () => {
  const color = useTheme();
  const isDark = color.background === "#000";

  // Grid line color: barely visible in both themes
  const lineColor = isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.07)";
  const cellSize = 40;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern
            id="grid"
            x="0"
            y="0"
            width={cellSize}
            height={cellSize}
            patternUnits="userSpaceOnUse"
          >
            {/* right edge */}
            <Line
              x1={cellSize}
              y1="0"
              x2={cellSize}
              y2={cellSize}
              stroke={lineColor}
              strokeWidth="1"
            />
            {/* bottom edge */}
            <Line
              x1="0"
              y1={cellSize}
              x2={cellSize}
              y2={cellSize}
              stroke={lineColor}
              strokeWidth="1"
            />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#grid)" />
      </Svg>
    </View>
  );
};

export default GridBackground;
