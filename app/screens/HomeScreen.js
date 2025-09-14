import { Feather, Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CategoryPill from "../components/CategoryPill";
import FilterPill from "../components/FilterPill";
import ItemCard from "../components/ItemCard";
import OutfitCard from "../components/OutfitCard";
import TabButton from "../components/TabButton";

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState("Collections");
  const [activeCategory, setActiveCategory] = useState("Work");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("Type");

  const filters = ["Type", "Style", "Mood", "Color"];

  const createOutfitGroups = (items) => {
    const groups = [];
    for (let i = 0; i < items.length; i += 3) {
      const group = items.slice(i, i + 3);
      if (group.length === 3) {
        groups.push({ id: `group-${i}`, items: group });
      }
    }
    return groups;
  };

  useEffect(() => {
    setLoading(true);
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((json) => {
        setProducts(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  const getUniqueCategories = () => {
    if (!products.length) return [];
    return ["Work", "Leisure", "Desk"];
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loaderContainer}>
        <Text style={styles.errorText}>Error: {error.message}</Text>
      </View>
    );
  }

  const renderCollections = () => {
    const outfitGroups = createOutfitGroups(products);
    return (
      <>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryPillsContainer}
        >
          {Platform.OS === 'web' ? (
            <View style={{ marginVertical: '45%' }}> <TouchableOpacity style={styles.addCategoryPill}>
              <Text style={styles.addCategoryText}>+ Add new</Text>
            </TouchableOpacity> </View>

          ) : (<TouchableOpacity style={styles.addCategoryPill}>
            <Text style={styles.addCategoryText}>+ Add new</Text>
          </TouchableOpacity>)}

          {getUniqueCategories().map((cat) => (
            <CategoryPill
              key={cat}
              title={cat}
              icon={
                cat === "Work"
                  ? "briefcase"
                  : cat === "Leisure"
                    ? "umbrella-beach"
                    : "bookmark"
              }
              isActive={activeCategory === cat}
              onPress={() => setActiveCategory(cat)}
            />
          ))}
        </ScrollView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentScroll}
        >
          {outfitGroups.map((group) => (
            <OutfitCard key={group.id} outfit={group} cardType="collections" />
          ))}
        </ScrollView>
      </>
    );
  };

  const renderOutfits = () => {
    const outfitGroups = createOutfitGroups(products);
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentScroll}
      >
        {outfitGroups.map((group) => (
          <OutfitCard key={group.id} outfit={group} cardType="outfits" />
        ))}
      </ScrollView>
    );
  };

  const renderItems = () => {
    return (
      <>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterPillsContainer}
        >
          {filters.map((filter) => (
            <FilterPill
              key={filter}
              title={filter}
              isActive={activeFilter === filter}
              onPress={() => setActiveFilter(filter)}
            />
          ))}
        </ScrollView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentScrollItems}
        >
          <View style={styles.itemGrid}>
            {products.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </View>
        </ScrollView>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Saved</Text>

      <View style={styles.tabNavContainer}>
        <TabButton
          title="Collections"
          isActive={activeTab === "Collections"}
          onPress={() => setActiveTab("Collections")}
        />
        <TabButton
          title="Outfits"
          isActive={activeTab === "Outfits"}
          onPress={() => setActiveTab("Outfits")}
        />
        <TabButton
          title="Items"
          isActive={activeTab === "Items"}
          onPress={() => setActiveTab("Items")}
        />
      </View>

      {activeTab === "Collections"
        ? renderCollections()
        : activeTab === "Outfits"
          ? renderOutfits()
          : renderItems()}

      <TouchableOpacity style={styles.sparkleButton}>
        <Text style={styles.sparkleText}>✨</Text>
      </TouchableOpacity>

      <View style={styles.bottomNav}>
        <Feather name="home" size={30} color="#A0A0A0" />
        <Ionicons name="apps-outline" size={30} color="#A0A0A0" />
        <View style={styles.bookmarkIconContainer}>
          <Feather name="bookmark" size={30} color="orange" />
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F6F3",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 20,
    marginTop: 10,
    marginBottom: 15,
  },
  tabNavContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#F7F6F3",
    borderWidth: 0.5,
    borderColor: "orange",
    borderRadius: 25,
    marginHorizontal: 20,
    padding: 5,
    marginBottom: 20,
  },
  categoryPillsContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 10,
  },
  filterPillsContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    marginBottom: Platform.OS === 'web' ? '30%' : 30,
    height: 35,
  },
  addCategoryPill: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#D4D4D4",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    height: 35,
  },
  addCategoryText: {
    color: "#8A8A8A",
    fontWeight: "500",
  },
  contentScroll: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  contentScrollItems: {
    paddingHorizontal: 10,
    paddingBottom: 100,
  },
  itemGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  sparkleButton: {
    position: "absolute",
    bottom: 90,
    right: 25,
    backgroundColor: "#fdfdfdff",
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  sparkleText: {
    fontSize: 24,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#F7F6F3",
    borderTopWidth: 1,
    borderColor: "#EFEFEF",
    paddingVertical: 15,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  bookmarkIconContainer: {
    borderRadius: 50,
    padding: 10,
  },
});
