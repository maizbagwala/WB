import {Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import ImageViewer from 'react-native-image-zoom-viewer';
import FastImage from 'react-native-fast-image';
import Config from '~/config';
import Utils from '~/utils';

interface Props {
  images: any[];
  showModal: boolean;
  onClose: Function;
}

export default function ImageZoomModal(prop: Props) {
  return (
    <Modal visible={prop.showModal} transparent={true}>
      <ImageViewer
        renderIndicator={() => <View />}
        renderHeader={() => (
          <TouchableOpacity
            style={styles.modalHeader}
            onPress={() => prop.onClose()}>
            <FastImage
              source={Config.Images.icons.ic_back}
              style={styles.iconBack}
            />
          </TouchableOpacity>
        )}
        enableSwipeDown={true}
        onSwipeDown={() => prop.onClose()}
        imageUrls={prop.images}
        failImageSource={{url: Config.Images.images.image_placeholder}}
      />
    </Modal>
  );
}

const styles = StyleSheet.create({
  iconBack: {
    height: Utils.normalize(16),
    width: Utils.normalize(18),
  },
  modalHeader: {
    position: 'absolute',
    backgroundColor: 'transparent',
    height: Utils.normalize(40),
    width: Utils.normalize(40),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    top: Utils.normalize(50),
    left: Utils.normalize(10),
  },
});
