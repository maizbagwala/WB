import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Components} from '~/components';
import Config from '~/config';
import Utils from '~/utils';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {ISport, ISports, transformSports} from '~/models/mapper/sport.ts';
import Toast from 'react-native-toast-message';

export default function SelectSport({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) {
  const {t} = useTranslation();
  const [data, setData] = useState<ISport[]>([]);
  const [filteredData, setFilteredData] = useState<ISport[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedIndex, setSelectedIndex] = useState<number | undefined>(
    undefined,
  );

  const {get} = useClient();

  //use effect

  useEffect(() => {
    getSports(page);
  }, []);

  useEffect(() => {
    if (
      route.params.value &&
      ((search.trim().length > 0 && filteredData.length > 0) ||
        (search.trim().length < 1 && data.length > 0))
    ) {
      let data1 = [];
      if (search.trim().length > 0) {
        data1 = filteredData;
      } else {
        data1 = data;
      }
      const index1 = data1.findIndex((value, index, obj) => {
        return route.params.value === value.name;
      });
      console.log(index1);
      setSelectedIndex(index1);
    }
  }, [data, search]);

  useEffect(() => {
    setFilteredData(
      data.filter(i => {
        return i.name.toLowerCase().includes(search.toLowerCase());
      }),
    );
  }, [search]);

  const getSports = async (pageNo: number) => {
    const obj = {
      search: search,
    };

    const res = await get<IAPIBase>(
      Config.ApiConfig.SPORTS + '?' + Utils.objToQueryString(obj),
    );
    if (res) {
      setPage(pageNo ?? 1);
      const sportRes: ISports = transformSports(res.data);
      if (search) {
        setData([...sportRes.data]);
      } else {
        setData([...data, ...sportRes.data]);
      }
    }
  };

  const onContinue = () => {
    console.log(selectedIndex);
    if (
      selectedIndex !== null &&
      selectedIndex !== undefined &&
      selectedIndex !== -1
    ) {
      if (route.params.callback) {
        route.params.callback(
          search.trim().length > 0
            ? filteredData[selectedIndex].name
            : data[selectedIndex].name,
          search.trim().length > 0
            ? filteredData[selectedIndex].id
            : data[selectedIndex].id,
        );
        navigation.pop();
      }
    } else {
      Toast.show({
        type: 'error',
        text1: 'Please select sport!',
        visibilityTime: 2000,
      });
    }
  };

  const renderItem = ({item, index}: {item: ISport; index: number}) => {
    const selectedStyle = {
      borderWidth: 1,
      borderColor:
        selectedIndex === index
          ? Config.AppStyles.color.COLOR_PRIMARY
          : Config.AppStyles.color.COLOR_WHITE,
    };
    const image = item.image
      ? {uri: Config.ApiConfig.BASE_IMAGE_URL + item.image}
      : Config.Images.images.sport_bg;
    return (
      <TouchableOpacity
        key={item.id}
        onPress={() => {
          setSelectedIndex(index);
          console.log(Config.ApiConfig.BASE_IMAGE_URL + item.image);
        }}
        style={{...styles.itemContainer, ...selectedStyle}}>
        <FastImage
          style={styles.itemImage}
          source={image}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text style={styles.itemText}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader
        onBackPress={navigation.pop}
        title={t('SELECT_YOUR_SPORT')}
      />
      <View style={styles.body}>
        <Components.WBInput
          containerStyle={styles.input}
          onchange={(text: string) => {
            console.log(text);
            setSearch(text);
          }}
          showSearchIcon={true}
          placeholder={t('SEARCH_SPORT')}
        />
        <FlatList
          style={styles.list}
          data={search.trim().length > 0 ? filteredData : data}
          columnWrapperStyle={styles.column}
          renderItem={renderItem}
          numColumns={3}
          keyExtractor={item => item.id}
        />
        <Components.WBButton
          containerStyle={styles.button}
          label={t('CONTINUE')}
          onPress={() => {
            onContinue();
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  body: {
    flex: 1,
    paddingHorizontal: Utils.normalize(16),
  },
  input: {
    marginTop: Utils.normalize(24),
  },
  list: {
    marginTop: Utils.normalize(24),
  },
  itemContainer: {
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    width: '30.5%',
    padding: Utils.normalize(8),
    borderRadius: Utils.normalize(5),
    marginRight: Utils.normalize(16),
  },
  column: {
    justifyContent: 'flex-start',
    marginVertical: Utils.normalize(8),
  },
  itemImage: {
    height: Utils.normalize(104),
    width: Utils.normalize(104),
  },
  itemText: {
    alignSelf: 'center',
    marginTop: Utils.normalize(10),
    marginBottom: Utils.normalize(2),
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontSize: Utils.normalize(14),
  },
  button: {
    marginVertical: Utils.normalize(8),
  },
});
