import { View, Text, Image, StyleSheet, ScrollView, Button } from "react-native";
import { useLayoutEffect } from "react";
import { useContext } from "react";
import { MEALS } from "../data/dummy-data";
import MealDetails from "../components/MealDetails";
import Subtitle from "../components/MealDetail/Subtitle";
import List from "../components/MealDetail/List";
import IconButton from "../components/IconButton";
import { FavoritesContext } from "../storee/context/favorites-context";
function MealDetailsScreen({route, navigation }) {

    const favoriteMealsCtx = useContext(FavoritesContext);
    const mealId = route.params.mealId;
    const selectedMeal = MEALS.find((meal)=> meal.id === mealId);
    const mealIsFavorite = favoriteMealsCtx.ids.includes(mealId)

    function changeFavoriteStatusHandler(){
        if(mealIsFavorite){
            favoriteMealsCtx.removefavorite(mealId);
        }else{
            favoriteMealsCtx.addfavorite(mealId);
        }
    }
    useLayoutEffect(()=>{
        navigation.setOptions({
            headerRight:()=>{
            return <IconButton
            icon={mealIsFavorite? 'star': 'star-outline'}
            color="white"
            onPress={changeFavoriteStatusHandler} />
        }
    });
    }, [navigation, changeFavoriteStatusHandler]);
    return(
        <>
        <ScrollView style={styles.rootContainer}> 
            <Image style={styles.image } source={{uri: selectedMeal.imageUrl}}   />
            <Text style={styles.title}>{selectedMeal.title}</Text>

            <View>
                <MealDetails 
                duration={selectedMeal.duration}
                complexity={selectedMeal.complexity}
                affordability={selectedMeal.affordability}
                textStyle={styles.detailedText}
                />
                <View style={styles.listOuterContainer}>
                    <View style={styles.listContainer}> 
                     <Subtitle>ingredients</Subtitle>
                    <List data={selectedMeal.ingredients} />              
                <Subtitle>Steps</Subtitle>
                    <List data={selectedMeal.steps} />
                </View>
               

                </View>
                
            </View>
            
            
        </ScrollView>
        </>
    )
}

export default MealDetailsScreen;

const styles = StyleSheet.create({
    rootContainer:{
        marginBottom: 32,
    },
    image:{
         width: '100%',
         height: 350,
    }, title:{
        fontWeight: 'bold',
        fontSize: 24,
        textAlign: 'center',
        margin: 8,
        color: 'white',
    },
    detailedText:{
        color: 'white',
    },
    listOuterContainer:{
        alignItems: 'center',
    },
    listContainer:{
        width: '80%',
    }
    

})