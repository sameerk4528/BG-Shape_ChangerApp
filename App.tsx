import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
SafeAreaViewBase
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {


  
  const [randomBG, setRandomBG] = useState("#ffffff");
  const [shapes, setShapes] = useState([]);

  const generateColor = () => {
    const hexRange = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += hexRange[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const handlePress = () => {

    const newBG = generateColor();
    setRandomBG(newBG);

    const shapeTypes = ["square", "circle", "rectangle", "oval"];
    const newShapesList = [];

    for (let i = 0; i < 4; i++) {
      newShapesList.push({
        id: i,
        type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
        color: generateColor(), 
      });
    }

    setShapes(newShapesList);
  };

  return (
    <>
      <StatusBar backgroundColor={randomBG} barStyle="dark-content" />
      <SafeAreaView style={[styles.container, { backgroundColor: randomBG }]}>
        

        <View style={styles.gridContainer}>
          {shapes.map((item) => (
            <View key={item.id} style={styles.shapeWrapper}>
              <View
                style={[
                  styles.baseShape,
                  { backgroundColor: item.color },
                  item.type === 'circle' && styles.circle,
                  item.type === 'square' && styles.square,
                  item.type === 'rectangle' && styles.rectangle,
                  item.type === 'oval' && styles.oval,
                ]}
              />
            </View>
          ))}
        </View>

        <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
          <View style={styles.actnbtn}>
            <Text style={styles.actnbtntxt}>PRESS ME</Text>
          </View>
        </TouchableOpacity>

      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContainer: {
    width: 320,
    height: 320,
    flexDirection: 'row',
    flexWrap: 'wrap', 
    marginBottom: 60,
  },
  shapeWrapper: {
    width: '50%', 
    height: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  baseShape: {
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  square: {
    width: 100,
    height: 100,
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  rectangle: {
    width: 120,
    height: 70,
  },
  oval: {
    width: 120,
    height: 70,
    borderRadius: 35,
  },
  actnbtn: {
    backgroundColor: '#000000',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 30,
  },
  actnbtntxt: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});