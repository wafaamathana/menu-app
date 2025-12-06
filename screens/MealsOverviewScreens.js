import { useEffect, useLayoutEffect } from "react";
//import {useRoute} from'@react-navigation/native';
import { MEALS, CATEGORIES } from "../data/dummy-data"; 

import MealsList from "../components/MealsList/MealsList";
function MealsOverviewScreen({route, navigation}) {
      //const route = useRoute();
      //Router.params  ---> alternative way is used to access the params passed in navigation;

      const catId = route.params.categoryId // to access the params passed in navigation;

      const displayedMeals = MEALS.filter((mealItem)=>{
        return mealItem.categoryIds.indexOf(catId) >=0;
      });

      // useEffect(()=>{ // updating the title of the screen dynamically after the component is rendered; to fix this we use layout effect hook instead of useEffect;
      useLayoutEffect(()=>{ // to update the title of the screen dynamically before the component is rendered;
      // to get the title of the category selected;
      const categoryTitle = CATEGORIES.find((category)=>category.id===catId).title

      // to set the dynamic title of the screen based on the category selected;
      navigation.setOptions({
        title: categoryTitle  ,
      });

      },[catId, navigation])
  
return( 
    <>
    <MealsList displayedMeals={displayedMeals} />
    </>
)
 
}
export default MealsOverviewScreen;

