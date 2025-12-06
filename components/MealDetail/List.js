import { StyleSheet, Text,View } from "react-native";

function List({data}) {
    return data.map((dataPoint) => (  
     <View  key={dataPoint} style={styles.listItem}> 
        <Text style={styles.itemTextStyle} >{dataPoint}</Text>
    </View>  
      ));
    
    
}
export default List;

const styles = StyleSheet.create({

    listItem:{
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginVertical: 4,
        marginHorizontal: 12,
        backgroundColor: '#9d8361',
    },
    itemTextStyle:{
        color: '#e6e5d5',
        textAlign: 'center',
    }

})