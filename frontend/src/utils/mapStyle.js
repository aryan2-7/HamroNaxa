export default function mapStyle(feature) {
 const kind = feature.properties.kind;
 if(kind === "road"){
        return {
      color: "#FFFFFF",
      weight: 3
    };
  }

  return {
    color: "#999999",
    weight: 1
  };
}