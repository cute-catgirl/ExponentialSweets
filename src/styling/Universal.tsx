import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    backgroundColor: "blue",
    alignItems: "center",
    padding: 8,
    borderRadius: 16,
  },
  buttonActive: {
    backgroundColor: "#0000C0"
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
  bigButton: {
    backgroundColor: "#f8c471", // light amber, like syrup
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
    width: "90%",
    borderRadius: 16,
    marginBottom: 8,
    boxShadow: "0px 1px 2px gray",
  },
  bigButtonActive: {
    backgroundColor: "#e59b2a", // darker amber when pressed
  },
  bigButtonText: {
    color: "#7b3f00", // caramel brown
    fontSize: 48,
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
    flex: 1,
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
  resTextContainerIcon: {
    flexDirection: "row",
  },
  resourceText: {
    fontSize: 18,
    textAlign: "center",
    fontFamily: "Nunito SemiBold",
  },
  sectionTitle: {
    marginTop: 20, // extra space between the rebirth card and the upgrades
    fontSize: 20,
    color: "black",
    fontFamily: "Nunito SemiBold",
  },
  homeContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: "5%",
    paddingVertical: 6,
    gap: 6,
  },
  tapButton: {
    flex: 1,
    width: "100%",
    marginBottom: 0,
    padding: 0,
  },
});