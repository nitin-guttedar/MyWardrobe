import { FontAwesome5 } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function CategoryPill({ title, icon, isActive, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.pill, isActive && styles.pillActive]}
      onPress={onPress}
    >
      {icon && (
        <FontAwesome5
          name={icon}
          size={14}
          color={isActive ? "#333" : "#8A8A8A"}
          style={styles.icon}
        />
      )}
      <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F6F3",
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 35,
    marginRight: 10,
    borderWidth: 0.5,
    borderColor: "orange",
  },
  pillActive: {
    backgroundColor: "#FFEDDB",
  },
  icon: {
    marginRight: 7,
  },
  pillText: {
    color: "#8A8A8A",
    fontWeight: "500",
    fontSize: 14,
  },
  pillTextActive: {
    color: "#333",
    fontWeight: "600",
  },
});
