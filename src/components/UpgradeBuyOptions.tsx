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
      <Pressable onClick={handleBuy1} style={styles.buyAmountButton}>
        <Text>x1</Text>
      </Pressable>
      <Pressable onClick={handleBuy5} style={styles.buyAmountButton}>
        <Text>x5</Text>
      </Pressable>
      <Pressable onClick={handleBuy10} style={styles.buyAmountButton}>
        <Text>x10</Text>
      </Pressable>
      <Pressable onClick={handleBuyMax} style={styles.buyAmountButton}>
        <Text>max</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  buyAmountCard: {
    flexDirection: "row",
    padding: 2,
    gap: 2,
  },
  buyAmountButton: {
    margin: 2,
    padding: 8,
    width: 44,
    backgroundColor: "#cccccc",
    borderRadius: 8,
    aspectRatio: 1,
    justifyContent: "center",
  },
  buttonSelected: {
    backgroundColor: "#7d97ff",
  },
  centerText: {
    textAlign: "center",
  },
});

export default UpgradeBuyOptions;
