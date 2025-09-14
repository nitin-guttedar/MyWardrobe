import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

export default function OutfitCard({ outfit, cardType }) {
  const items = outfit.items;
  const numItems = items.length;

  if (numItems < 3) return null;

  const renderLayout = () => {
    if (cardType === "outfits") {
      return (
        <View style={styles.imageGridOutfits}>
          <Image
            source={{ uri: items[0].image }}
            style={styles.imageOutfitLarge}
          />
          <View style={styles.outfitSmallImagesContainer}>
            <Image
              source={{ uri: items[1].image }}
              style={styles.imageOutfitSmall}
            />
            <Image
              source={{ uri: items[2].image }}
              style={styles.imageOutfitSmall}
            />
          </View>
        </View>
      );
    } else {
      return (
        <View style={styles.imageGridCollections}>
          <View style={styles.leftColumn}>
            <Image
              source={{ uri: items[0].image }}
              style={styles.imageLeftLarge}
            />
          </View>
          <View style={styles.rightColumn}>
            <Image
              source={{ uri: items[1].image }}
              style={styles.imageRightSmall}
            />
            <Image
              source={{ uri: items[2].image }}
              style={styles.imageRightSmall}
            />
          </View>
        </View>
      );
    }
  };

  return (
    <View style={styles.card}>
      {renderLayout()}
      <TouchableOpacity style={styles.bookmarkIcon}>
        <Ionicons name="bookmark" size={20} color="#474747" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    marginBottom: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  bookmarkIcon: {
    position: "absolute",
    bottom: 20,

    right: 20,
    backgroundColor: "rgb(247, 246, 244)",
    borderRadius: 14,
    padding: 7,
  },
  imageGridCollections: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "white",
  },
  leftColumn: {
    width: "48.5%",
    backgroundColor: "rgba(242, 239, 239, 1)",
    borderRadius: 15,
  },
  rightColumn: {
    width: "48.5%",
    flexDirection: "column",
    justifyContent: "space-between",
    // backgroundColor: "rgba(242, 239, 239, 1)",
    borderRadius: 15,
  },
  imageLeftLarge: {
    width: "100%",
    height: 330,
    borderRadius: 10,
    resizeMode: "contain",
  },
  imageRightSmall: {
    width: "100%",
    height: 160,
    borderRadius: 10,
    resizeMode: "contain",
    justifyContent: "space-around",
    backgroundColor: 'rgba(242, 239, 239, 1)',
  },

  imageGridOutfits: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  imageOutfitLarge: {
    width: "48.5%",
    height: 330,
    borderRadius: 10,
    resizeMode: "contain",
    backgroundColor: 'rgba(242, 239, 239, 1)',
  },
  outfitSmallImagesContainer: {
    width: "48.5%",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  imageOutfitSmall: {
    width: "100%",
    height: 160,
    borderRadius: 5,
    resizeMode: "contain",
    backgroundColor: 'rgba(242, 239, 239, 1)',
  },
});
