import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import Flex from './flex1';
import FlexDirectionBasics from './flexdirection';
import DirectionLayout from './layoutDirection';
import JustifyContentBasics from './justifyContent';
import AlignItemsLayout from './alignItems';
import AlignSelfLayout from './alignSelf';
import AlignContentLayout from './alignContent';
import FlexWrapLayout from './flexWrap';
import FlexBGS from './flexBGS';
import RowGapAndColumnGap from './gap';
import WidthHeightBasics from './flexWH';
import PositionLayout from './reactPosition';

export default function App() {
  return (
   
    <ScrollView>
      <View style={{height:500}}>
        <Flex />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <FlexDirectionBasics />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <DirectionLayout />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <JustifyContentBasics />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <AlignItemsLayout />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <AlignSelfLayout />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <AlignContentLayout />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <FlexWrapLayout />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <FlexBGS />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <RowGapAndColumnGap />
      </View>
      <View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <WidthHeightBasics />
      </View>
      \<View
        style={{
          borderBottomColor: 'black',
          borderBottomWidth: 1,
        }}
      />
      <View style={{height:500}}>
        <PositionLayout />
      </View>
    </ScrollView>

  );
}


