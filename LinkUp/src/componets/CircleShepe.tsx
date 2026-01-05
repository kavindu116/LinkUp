import { View } from "react-native";


interface Circle {
    width: number,
    hight: number,
    boderRedius: number;
    className?:string;
    fillColor?: string,
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
}


export default function CircleShepe(c: Circle) {



    return (
        <View className={`${c.className??""}`}
            style={{
                width: c.width,
                height: c.hight,
                borderRadius: c.boderRedius,
                position: "absolute",

                ...(c.top !== undefined && { top: c.top }),
                ...(c.bottom !== undefined && { bottom: c.bottom }),
                ...(c.left !== undefined && { left: c.left }),
                ...(c.right !== undefined && { right: c.right }),
                ...(c.fillColor !== undefined && { backgroundColor: c.fillColor }),
                
                zIndex:0,
            }}></View>
    );
}