import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function FilterPill({ title, isActive, onPress }) {
    return (
        <TouchableOpacity
            style={[styles.pill, isActive && styles.pillActive]}
            onPress={onPress}
        >
            <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
                {title}
            </Text>
            <Ionicons
                name="chevron-down"
                size={16}
                color={isActive ? "#333" : "#8A8A8A"}
                style={styles.filterIcon}
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    pill: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 0.5,
        borderColor: 'orange',
        borderRadius: 20,
        paddingHorizontal: 15,
        height: 35,
        marginRight: 10,
    },
    pillActive: {
        backgroundColor: "#FFEDDB",
        borderWidth: 1,
        borderColor: "orange",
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
    filterIcon: {
        marginLeft: 5,
    },
});
