import { styles } from "@/styling/Universal";
import { Pressable, Text, View } from "react-native";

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
      <Pressable
        onPress={handleBuy1}
        style={[
          styles.buyAmountButton,
          curBuyCount === 1 && styles.buttonSelected,
        ]}
      >
        <Text>x1</Text>
      </Pressable>
      <Pressable
        onPress={handleBuy5}
        style={[
          styles.buyAmountButton,
          curBuyCount === 5 && styles.buttonSelected,
        ]}
      >
        <Text>x5</Text>
      </Pressable>
      <Pressable
        onPress={handleBuy10}
        style={[
          styles.buyAmountButton,
          curBuyCount === 10 && styles.buttonSelected,
        ]}
      >
        <Text>x10</Text>
      </Pressable>
      <Pressable
        onPress={handleBuyMax}
        style={[
          styles.buyAmountButton,
          curBuyCount === -1 && styles.buttonSelected,
        ]}
      >
        <Text>max</Text>
      </Pressable>
    </View>
  );
};

export default UpgradeBuyOptions;
