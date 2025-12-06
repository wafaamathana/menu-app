import { StyleSheet, Text, View } from "react-native";
function Subtitle({children, style}) {
    return (<>
        <View style={styles.subtitleContainer}>
                <Text style={styles.subtitle}>{children}</Text>
         </View>
    </>)
}

export default Subtitle;

const styles = StyleSheet.create({
    subtitle:{
        color: '#e6e5d5', 
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    subtitleContainer:{
        borderBottomColor: '#e6e5d5',
        borderBottomWidth: 2,
        marginHorizontal: 12,
        marginVertical: 4,
        padding: 6,
        margin:4
    }
});