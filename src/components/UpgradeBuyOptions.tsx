import { Pressable, StyleSheet, Text, View } from "react-native";

interface BuyCountButtonProps {
  countLabel: String;
  clickHandler: () => void;
}

interface UpgradeBuyOptionsProps {
  curBuyCount: number;
  setNewBuyCount: (newBuyCount: number) => void;
}

const UpgradeBuyOptions = ({
  curBuyCount,
  setNewBuyCount,
}: UpgradeBuyOptionsProps) => {
  // button click handlers
  const handleBuy1 = () => {
    setNewBuyCount(1);
  };
  const handleBuy5 = () => {
    setNewBuyCount(5);
  };
  const handleBuy10 = () => {
    setNewBuyCount(10);
  };
  const handleBuyMax = () => {
    setNewBuyCount(-1);
  };

  return (
    <View style={styles.buyAmountCard}>
      {/* simply here to display the buy count while testing */}
      <Text>{curBuyCount}</Text>
      <Pressable onPress={handleBuy1} style={styles.buyAmountButton}>
        <Text>x1</Text>
      </Pressable>
      <Pressable onPress={handleBuy5} style={styles.buyAmountButton}>
        <Text>x5</Text>
      </Pressable>
      <Pressable onPress={handleBuy10} style={styles.buyAmountButton}>
        <Text>x10</Text>
      </Pressable>
      <Pressable onPress={handleBuyMax} style={styles.buyAmountButton}>
        <Text>max</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  buyAmountCard: {
    flexDirection: "row",
    backgroundColor: "#00ff59",
    padding: 2,
  },
  buyAmountButton: {},
});

export default UpgradeBuyOptions;
