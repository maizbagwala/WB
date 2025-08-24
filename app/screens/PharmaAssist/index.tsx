import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import React, {useRef} from 'react';
import {Components} from '~/components';
import {useTranslation} from 'react-i18next';
import Config from '~/config';
import SimpleReactValidator from 'simple-react-validator';
import Utils from '~/utils';
import {useClient} from '~/services/client.ts';
import {IAPIBase} from '~/models/apiBase.ts';
import {styles} from '~/screens/PharmaAssist/styles.ts';
import Modal from 'react-native-modal';
import FastImage from 'react-native-fast-image';
import Toast from 'react-native-toast-message';
import {IDropdownRef} from 'react-native-element-dropdown';

export default function PharmaAssist({navigation}: {navigation: any}) {
  const {t} = useTranslation();
  const [damage, setDamage] = React.useState<'Injury' | 'Ailment'>();
  const [ailment, setAilment] = React.useState('');
  const [bodyArea, setBodyArea] = React.useState('');
  const [specificArea, setSpecificArea] = React.useState('');
  const [symptom, setSymptom] = React.useState('');
  const [symptomAilment, setSymptomAilment] = React.useState('');
  const [modalVisible, setModalVisible] = React.useState(false);
  const validator = useRef<SimpleReactValidator>(new SimpleReactValidator());
  const validatorAilment = useRef<SimpleReactValidator>(
    new SimpleReactValidator(),
  );
  const ref = useRef();
  const refDropdown = useRef<IDropdownRef>(null);

  const {post} = useClient();

  const onFindPharmaProducts = async () => {
    validator.current.message(t('DAMAGE_TYPE'), damage, 'required');
    validator.current.message(
      t('BODY_AREA_EFFECTED'),
      bodyArea.trim(),
      'required',
    );
    validator.current.message(
      t('SELECT_SPECIFIC_AREA'),
      specificArea.trim(),
      'required',
    );
    validator.current.message(t('SELECT_SYMPTOM'), symptom.trim(), 'required');

    validatorAilment.current.message(t('DAMAGE_TYPE'), damage, 'required');
    validatorAilment.current.message(t('SELECT_AILMENT'), ailment, 'required');
    validatorAilment.current.message(
      t('SELECT_SYMPTOM'),
      symptomAilment.trim(),
      'required',
    );

    if (damage && damage === 'Ailment') {
      if (!Utils.isAllFieldValid(validatorAilment.current)) {
        return;
      }
    } else {
      if (!Utils.isAllFieldValid(validator.current)) {
        return;
      }
    }

    setModalVisible(true);
  };

  const jsonData = {
    bodyAreas: [
      {
        name: 'Head',
        specificAreas: [
          {name: 'Scalp'},
          {name: 'Forehead'},
          {name: 'Eyes'},
          {name: 'Nose'},
          {name: 'Mouth'},
          {name: 'Ears'},
        ],
      },
      {
        name: 'Torso',
        specificAreas: [
          {name: 'Chest'},
          {name: 'Abdomen'},
          {name: 'Back'},
          {name: 'Sides'},
        ],
      },
      {
        name: 'Arm',
        specificAreas: [
          {name: 'Shoulder'},
          {name: 'Elbow'},
          {name: 'Forearm'},
          {name: 'Wrist'},
          {name: 'Hand'},
        ],
      },
      {
        name: 'Leg',
        specificAreas: [
          {name: 'Hip'},
          {name: 'Thigh'},
          {name: 'Knee'},
          {name: 'Shin'},
          {name: 'Ankle'},
          {name: 'Foot'},
        ],
      },
    ],
    symptoms: [
      {name: 'Pain'},
      {name: 'Swelling'},
      {name: 'Redness'},
      {name: 'Numbness'},
      {name: 'Tingling'},
      {name: 'Bruising'},
      {name: 'Stiffness'},
      {name: 'Weakness'},
    ],
  };
  const jsonAilment = {
    ailment: [
      {
        name: 'Cold & Flu',
        symptom: [
          {name: 'Runny or stuffy nose'},
          {name: 'Sore throat'},
          {name: 'Coughing'},
          {name: 'Sneezing'},
          {name: 'Fever'},
          {name: 'Body aches'},
          {name: 'Fatigue'},
          {name: 'Chills'},
          {name: 'Headache'},
          {name: 'Congestion'},
        ],
      },
      {
        name: 'Allergies',
        symptom: [
          {name: 'Sneezing'},
          {name: 'Itchy eyes, nose, or throat'},
          {name: 'Watery eyes'},
          {name: 'Runny or stuffy nose'},
          {name: 'Coughing (due to postnasal drip)'},
          {name: 'Hives or skin rashes'},
          {name: 'Shortness of breath (in more severe cases)'},
          {name: 'Swelling (in more severe allergic reactions)'},
        ],
      },
      {
        name: 'Digestive Issues',
        symptom: [
          {name: 'Stomach pain or cramps'},
          {name: 'Bloating'},
          {name: 'Nausea or vomiting'},
          {name: 'Diarrhea or constipation'},
          {name: 'Heartburn or acid reflux'},
          {name: 'Gas'},
          {name: 'Indigestion'},
          {name: 'Loss of appetite'},
        ],
      },
      {
        name: 'Respiratory Issues',
        symptom: [
          {name: 'Shortness of breath'},
          {name: 'Wheezing'},
          {name: 'Coughing (sometimes chronic)'},
          {name: 'Chest tightness or pain'},
          {name: 'Excess mucus or phlegm'},
          {name: 'Fatigue due to breathing difficulties'},
          {name: 'Rapid or shallow breathing'},
        ],
      },
      {
        name: 'Skin Issues',
        symptom: [
          {name: 'Redness or rashes'},
          {name: 'Dry, flaky, or peeling skin'},
          {name: 'Itching'},
          {name: 'Swelling or inflammation'},
          {name: 'Blisters or hives'},
          {name: 'Cracked or bleeding skin'},
          {name: 'Skin sensitivity or tenderness'},
        ],
      },
    ],
  };

  const submitForm = async () => {
    setModalVisible(false);
    const data: any = {
      category: damage?.toLowerCase(),
    };
    if (damage === 'Ailment') {
      data.body_part = ailment;
      data.symptom = symptomAilment;
    } else {
      data.body_part = bodyArea;
      data.specific_part = specificArea;
      data.symptom = symptom;
    }

    Components.AppLoader.show(
      t('GENERATING_WHATS_BANNED_RECOMMENDED_LIST'),
      true,
    );
    const res = await post<IAPIBase>(
      Config.ApiConfig.PHARMA_ASSIST,
      data,
      false,
    );
    if (res && res.success) {
      navigation.pop();
      navigation.navigate(Config.Routes.ProductList, {
        from: 'pharmaAssist',
        data: res.data,
      });
    } else {
      Components.AppLoader.hide();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <Components.WBHeader
            onBackPress={navigation.pop}
            title={t('ATHLETE_PHARMA_ASSISTANT')}
          />
          <ScrollView style={styles.body}>
            <Text style={styles.text1}>{t('PHARMA_ASSIST_TEXT1')}</Text>
            <Text style={styles.text2}>{t('PHARMA_ASSIST_TEXT2')}</Text>

            <Components.WBInput
              inputRef={refDropdown}
              value={damage}
              rightIcon={Config.Images.icons.ic_dropdown}
              onchange={(text: 'Injury' | 'Ailment') => {
                setDamage(text);
              }}
              onDropdownChange={(item: any) => {
                setDamage(item.name);
              }}
              containerStyle={styles.marginInput}
              placeholder={t('SELECT_DAMAGE_TYPE')}
              searchPlaceholder={t('SEARCH')}
              label={t('SELECT_DAMAGE_TYPE_?')}
              isDropDown={true}
              isDisabled={true}
              dropdownData={[{name: 'Ailment'}, {name: 'Injury'}]}
            />
            {damage === 'Injury' && (
              <>
                <Components.WBInput
                  value={bodyArea}
                  rightIcon={Config.Images.icons.ic_dropdown}
                  onchange={(text: string) => {
                    setBodyArea(text);
                  }}
                  onDropdownChange={(item: any) => {
                    setBodyArea(item.name);
                  }}
                  containerStyle={styles.marginInput}
                  placeholder={t('SELECT_BODY_AREA')}
                  searchPlaceholder={t('SEARCH_BODY_AREA')}
                  label={t('BODY_AREA_EFFECTED')}
                  isDropDown={true}
                  inputRef={ref}
                  dropdownData={jsonData.bodyAreas}
                />
                <Components.WBInput
                  value={specificArea}
                  rightIcon={Config.Images.icons.ic_dropdown}
                  onchange={(text: string) => {
                    setSpecificArea(text);
                  }}
                  onDropdownChange={(item: any) => {
                    setSpecificArea(item.name);
                  }}
                  containerStyle={styles.marginInput}
                  placeholder={t('SELECT_SPECIFIC_AREA')}
                  searchPlaceholder={t('SEARCH_SPECIFIC_AREA')}
                  label={t('SELECT_SPECIFIC_AREA')}
                  isDropDown={true}
                  onFocus={() => {
                    if (!bodyArea) {
                      Toast.show({
                        type: 'error',
                        text1: `Please select a ${t(
                          'BODY_AREA_EFFECTED',
                        )} field first.`,
                      });
                    }
                  }}
                  dropdownData={
                    jsonData.bodyAreas.find(v => v.name === bodyArea)
                      ?.specificAreas
                  }
                />
                <Components.WBInput
                  value={symptom}
                  rightIcon={Config.Images.icons.ic_dropdown}
                  onchange={(text: string) => {
                    setSymptom(text);
                  }}
                  onDropdownChange={(item: any) => {
                    setSymptom(item.name);
                  }}
                  containerStyle={styles.marginInput}
                  placeholder={t('SELECT_SYMPTOM')}
                  searchPlaceholder={t('SEARCH_SYMPTOM')}
                  label={t('SELECT_SYMPTOM')}
                  isDropDown={true}
                  dropdownData={jsonData.symptoms}
                />
              </>
            )}
            {damage === 'Ailment' && (
              <>
                <Components.WBInput
                  value={ailment}
                  rightIcon={Config.Images.icons.ic_dropdown}
                  onchange={(text: string) => {
                    setAilment(text);
                  }}
                  onDropdownChange={(item: any) => {
                    setAilment(item.name);
                  }}
                  containerStyle={styles.marginInput}
                  placeholder={t('SELECT_AILMENT')}
                  searchPlaceholder={t('SEARCH_AILMENT')}
                  label={t('SELECT_AILMENT')}
                  isDropDown={true}
                  inputRef={ref}
                  dropdownData={jsonAilment.ailment}
                />
                <Components.WBInput
                  value={symptomAilment}
                  rightIcon={Config.Images.icons.ic_dropdown}
                  onchange={(text: string) => {
                    setSymptomAilment(text);
                  }}
                  onDropdownChange={(item: any) => {
                    setSymptomAilment(item.name);
                  }}
                  containerStyle={styles.marginInput}
                  placeholder={t('SELECT_SYMPTOM')}
                  searchPlaceholder={t('SEARCH_SYMPTOM')}
                  label={t('SELECT_SYMPTOM')}
                  isDropDown={true}
                  dropdownData={
                    jsonAilment.ailment.find(v => v.name === ailment)?.symptom
                  }
                />
              </>
            )}
            <Components.WBButton
              onPress={() => onFindPharmaProducts()}
              label={t('FIND_PHARMA_PRODUCTS')}
            />
            <Modal isVisible={modalVisible}>
              <View style={styles.modalContainer}>
                <FastImage
                  style={styles.disclaimerIcon}
                  source={Config.Images.icons.ic_warning_black}
                  resizeMode={FastImage.resizeMode.contain}
                />
                <View style={styles.columnView}>
                  <Text style={styles.disclaimerTitle}>
                    {t('DISCLAIMER_MESSAGE')}
                  </Text>
                  <Text style={styles.disclaimerContent}>
                    {t('DISCLAIMER_DESCRIPTION')}
                  </Text>
                  <Components.WBButton
                    label={t('I_UNDERSTAND')}
                    onPress={() => {
                      submitForm().then();
                    }}
                  />
                </View>
              </View>
            </Modal>
          </ScrollView>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
