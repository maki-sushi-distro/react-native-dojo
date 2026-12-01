import { StyleSheet } from "react-native";

export const fonts = {
  retro: "RetroBit",
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "flex-start",
    backgroundColor: "#eae7ce",
  },
  hero: {
    alignItems: "center",
    gap: 12,
  },
  caption: {
    alignItems: "center",
    marginTop: 24,
    color: "#D6D3D1",
    borderRadius: 20,
    borderColor: "#A71211",
    borderWidth: 2,
    padding: 20,
    backgroundColor: "#FFFDEB",
  },
  bottomSection: {
    flex: 1,
    position: "relative",
    marginTop: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.retro,
    fontSize: 40,
    fontWeight: "bold",
    color: "#A71211",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#555",
    lineHeight: 26,
  },
  img: {
    width: 360,
    height: 280,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#A71211",
    alignSelf: "center",
  },
  lowerImage: {
    width: 400,
    aspectRatio: 1.5,
  },
  actions: {
    alignItems: "center",
    marginTop: 10,
  },

  buttonOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    gap: 12,
  },
  buttonStart: {
    padding: 2,
    backgroundColor: "#A71211",
    width: 250,
    height: 65,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonStartText: {
    color: "#ffffff",
  },

  buttonContinue: {
    padding: 2,
    backgroundColor: "#fffbed",
    width: 250,
    height: 65,
    borderRadius: 20,
    borderColor: "#561010",
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
});
