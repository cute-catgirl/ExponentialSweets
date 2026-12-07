import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    backgroundColor: "blue",
    alignItems: "center",
    padding: 8,
    borderRadius: 16,
  },
  buttonDisabled: {
    backgroundColor: "gray",
  },
  buttonSelected: {
    backgroundColor: "#7d97ff",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontFamily: "Nunito SemiBold",
  },
  buyAmountCard: {
    flexDirection: "row",
    padding: 2,
    gap: 2,
    marginRight: 8,
  },
  buyAmountButton: {
    margin: 2,
    padding: 8,
    width: 44,
    backgroundColor: "#cccccc",
    borderRadius: 8,
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    padding: 8,
    width: "100%",
    borderRadius: 16,
    backgroundColor: "lightblue",
    boxShadow: "0px 1px 2px gray",
    gap: 4, // added from UpgradeCard
  },
  rebirthCard: {
    backgroundColor: "lightgreen",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 24,
    color: "black",
    fontFamily: "Nunito SemiBold",
  },
  cardText: {
    fontSize: 12,
    color: "black",
    fontFamily: "Nunito",
  },
  centerText: {
    textAlign: "center",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  list: {
    width: "90%",
    gap: 10,
    marginVertical: 20,
  },
  buildingList: {
    display: "flex",
    flex: 1,
  },
  progressBar: {
    height: 20,
    backgroundColor: "gray",
    borderRadius: 9999,
    overflow: "hidden",
  },
  progressBarContainer: {
    flex: 1, // added from BuildingCard
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 30,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "black",
  },
  resourceNum: {
    fontSize: 12,
    color: "black",
    fontFamily: "Nunito",
  },
  resourceTextContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 5,
    gap: 5,
  },
  resourceText: {
    textAlign: "center",
    fontFamily: "Nunito SemiBold",
  },
});