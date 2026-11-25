import { Text, View, StyleSheet } from "react-native";

interface BuyCountButtonProps {
    countLabel: String,
    clickHandler: () => void,
}

interface UpgradeBuyOptionsProps {
    curBuyCount: number,
    setNewBuyCount: (newBuyCount: number) => void,
};

const UpgradeBuyOptions = ({curBuyCount, setNewBuyCount}: UpgradeBuyOptionsProps) => {
    // button click handlers
    const handleBuy1 = () => {
        setNewBuyCount(1);
    };
    const handleBuy5 = () => {
        setNewBuyCount(5);
    };
    const handleBuy10 = () => {
        setNewBuyCount(10);
    }
    const handleBuyMax = () => {
        setNewBuyCount(-1);
    };

    return (
        <View style={styles.buyAmountCard}>
            {/* simply here to display the buy count while testing */}
            <Text>
                {curBuyCount}
            </Text>
            <button 
                onClick={handleBuy1}
                style={styles.buyAmountButton}
            >
                x1
            </button>
            <button 
                onClick={handleBuy5}
                style={styles.buyAmountButton}
            >
                x5
            </button>
            <button 
                onClick={handleBuy10}
                style={styles.buyAmountButton}
            >
                x10
            </button>
            <button 
                onClick={handleBuyMax}
                style={styles.buyAmountButton}
            >
                max
            </button>
        </View>
    )
};

const styles = StyleSheet.create({
    buyAmountCard: {
        flexDirection: "row",
        backgroundColor: "#00ff59",
        padding: 2,
    },
    buyAmountButton: {

    },
});

export default UpgradeBuyOptions;