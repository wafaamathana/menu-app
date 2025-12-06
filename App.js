import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import CategoriesScreen from './screens/CategoriesScreen';
import {NavigationContainer} from '@react-navigation/native';
import {createDrawerNavigator} from "@react-navigation/drawer";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MealsOverviewScreen from './screens/MealsOverviewScreens';
import MealDetailsScreen from './screens/MealDetailsScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import { Ionicons } from '@expo/vector-icons';
import FavoritesContextProvider from './storee/context/favorites-context';
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator(){
  return(
    <Drawer.Navigator
      screenOptions={{headerStyle: {backgroundColor: '#351401'},
          headerTintColor: 'white',
          sceneStyle: {backgroundColor: '#66281f'},
           animation: 'slide_from_right',
          drawerContentStyle: {backgroundColor: '#66281f'},
          drawerInactiveTintColor:  'white',
          drawerActiveTintColor:'#351401',
          drawerActiveBackgroundColor: '#e4baa1',

          }}>  
      <Drawer.Screen name="Categories" component={CategoriesScreen}
       options={
       { title:"All Categories",
        drawerIcon: ({color, size})=> <Ionicons name="list" color={color} size={size} />
       }}
         />
      <Drawer.Screen name="Favorites" component={FavoritesScreen} 
      options={
       { 
        drawerIcon: ({color, size})=> <Ionicons name="star" color={color} size={size} />
       }}/>
    </Drawer.Navigator>
  )
}

export default function App() {
  return (
    <>
      <StatusBar style='light' />
      <FavoritesContextProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ //Sharing common options across screens
          headerStyle: {backgroundColor: '#351401'},
          headerTintColor: 'white',
          contentStyle: {backgroundColor: '#66281f'},
         
        }}>
          <Stack.Screen name='Drawer'
           component={DrawerNavigator} 
           options={{ 
            headerShown: false, //Hides the header for this screen

          }} 
          />
          <Stack.Screen name="MealsOverview" 
          component={MealsOverviewScreen}
         // options={({route, navigation})=>{
         //   const catId = route.params.categoryId;
         //   return {
         //     title: catId,
         //   };
         // }}
          />
          <Stack.Screen name='MealDetails' component={MealDetailsScreen} 
          options={
            {title: 'About the Meal',}
            
          } />
          
        </Stack.Navigator>
       
        </NavigationContainer>
        </FavoritesContextProvider>
      
    </>
  ); 
}

const styles = StyleSheet.create({
  container: {},
});
