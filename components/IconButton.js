import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';
function IconButton({icon, color, size, onPress}) {
    return <Pressable onPress={onPress} style={({pressed})=> pressed && {opacity: 0.7}}>

        <Ionicons name={icon} size={25} color={color} />
        </Pressable>
}
export default IconButton;


const styles = StyleSheet.create({
    pressed:{
        opacity: 0.7,
    }
})