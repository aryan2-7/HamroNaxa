export default function mapStyle(feature) {
 const kind = feature.properties.kind;
 if(kind === "road"){
        return {
      color: "#999999",
      weight: 3
    };
  }

 else if(kind =="forest"){
  return {
    color: "#0b3b04",
    weight: 1
  };
 }

 else if(kind =="park"){
  return {
    color: "#1a9601",
    weight: 2
  };
 }

  else if(kind =="green"){
  return {
    color: "#1a9601",
    weight: 2
  };
 }

  else if((kind =="river")||(kind =="water")){
  return {
    color: "#0bd0f3",
    weight: 2
  };
 }

 else if(kind =="building"){
  return {
    color: "#0bb6f5",
    weight: 1
  };
 }

  return {
    color: "#FFFF",
    weight: 1
  };
}

