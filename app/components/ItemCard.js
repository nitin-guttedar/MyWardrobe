import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ItemCard({ item }) {
  const getTag = (product) => {
    const category = product.category.toLowerCase();
    if (category.includes("clothing")) {
      const title = product.title.toLowerCase();
      if (
        title.includes("top") ||
        title.includes("blouse") ||
        title.includes("shirt") ||
        title.includes("t-shirt")
      )
        return "Top";
      if (title.includes("dress")) return "Dress";
      if (
        title.includes("pants") ||
        title.includes("shorts") ||
        title.includes("jeans")
      )
        return "Bottom";
    }
    return product.category.split(" ")[0];
  };

  const tag = getTag(item);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <TouchableOpacity style={styles.bookmarkIcon}>
          <Ionicons name="bookmark" size={20} color="#474747" />
        </TouchableOpacity>
        <View style={styles.infoContainer}>
          <View style={styles.tagPill}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {item.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "48%",
    alignItems: "center",
    marginBottom: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 180,
    resizeMode: "contain",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  infoContainer: {
    padding: 10,
    paddingTop: 5,
  },
  bookmarkIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(242, 239, 239, 1)",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagPill: {
    backgroundColor: "#EAEAEA",
    borderRadius: 15,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: "flex-start",
    marginBottom: 5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8A8A8A",
  },
  title: {
    fontSize: 12,
    fontWeight: "400",
    color: "#333",
    textAlign: "center",
    marginVertical: 15,
  },
});
