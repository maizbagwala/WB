import {AppState, AppStateStatus, SafeAreaView} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {styles} from '~/screens/Barcode/styles.ts';
import {Components} from '~/components';
import Config from '~/config';
import {
  Anchor,
  Camera,
  CameraSettings,
  DataCaptureContext,
  DataCaptureView,
  FrameSourceState,
  MeasureUnit,
  NumberWithUnit,
  PointWithUnit,
  RectangularViewfinder,
  RectangularViewfinderLineStyle,
  RectangularViewfinderStyle,
  TorchSwitchControl,
  VideoResolution,
  ZoomSwitchControl,
} from 'scandit-react-native-datacapture-core';
import {
  BarcodeCapture,
  BarcodeCaptureOverlay,
  BarcodeCaptureOverlayStyle,
  BarcodeCaptureSession,
  BarcodeCaptureSettings,
  Symbology,
} from 'scandit-react-native-datacapture-barcode';

export default function Barcode({navigation}: {navigation: any}) {
  const viewRef = useRef<DataCaptureView>(null);
  const dataCaptureContext = useMemo(() => {
    return DataCaptureContext.forLicenseKey(Config.ApiConfig.SCANDIT_KEY);
  }, []);

  const [camera, setCamera] = useState<Camera | null>(null);
  const [barcodeCaptureMode, setBarcodeCaptureMode] =
    useState<BarcodeCapture | null>(null);
  const [isBarcodeCaptureEnabled, setIsBarcodeCaptureEnabled] = useState(false);
  const [cameraState, setCameraState] = useState(FrameSourceState.Off);
  const lastCommand = useRef<string | null>(null);
  useEffect(() => {
    const handleAppStateChangeSubscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    setupScanning();
    startCapture().then();
    return () => {
      handleAppStateChangeSubscription.remove();
      stopCapture();
      dataCaptureContext.dispose();
    };
  }, []);
  useEffect(() => {
    if (camera) {
      camera.switchToDesiredState(cameraState).then();
    }
  }, [cameraState]);

  useEffect(() => {
    if (barcodeCaptureMode) {
      barcodeCaptureMode.isEnabled = isBarcodeCaptureEnabled;
    }
  }, [isBarcodeCaptureEnabled]);

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState.match(/inactive|background/)) {
      stopCapture();
    } else {
      startCapture().then();
    }
  };

  const setupScanning = () => {
    const cameraSettings = new CameraSettings();
    cameraSettings.preferredResolution = VideoResolution.FullHD;

    const camera = Camera.withSettings(cameraSettings);
    dataCaptureContext.setFrameSource(camera).then();
    setCamera(camera);

    const settings = new BarcodeCaptureSettings();

    settings.enableSymbologies([
      Symbology.EAN13UPCA,
      Symbology.UPCE,
      Symbology.EAN8,
      Symbology.Code39,
      Symbology.Code93,
      Symbology.Code128,
      Symbology.Code11,
      Symbology.Code25,
      Symbology.Codabar,
      // Symbology.InterleavedTwoOfFive,
      Symbology.MSIPlessey,
      Symbology.QR,
      Symbology.DataMatrix,
      Symbology.Aztec,
      Symbology.MaxiCode,
      Symbology.DotCode,
      Symbology.KIX,
      Symbology.RM4SCC,
      Symbology.GS1Databar,
      Symbology.GS1DatabarExpanded,
      Symbology.GS1DatabarLimited,
      Symbology.PDF417,
      Symbology.MicroPDF417,
      Symbology.MicroQR,
      Symbology.Code32,
      Symbology.Lapa4SC,
      Symbology.IATATwoOfFive,
      Symbology.MatrixTwoOfFive,
      Symbology.USPSIntelligentMail,
      // Symbology.ArUco,
      // Symbology.Upu4State,
      // Symbology.AustralianPost,
      // Symbology.FrenchPost,
    ]);

    const symbologySettings = settings.settingsForSymbology(Symbology.Code39);
    symbologySettings.activeSymbolCounts = [
      7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    ];
    const symbologySettingsEAN13UPCA = settings.settingsForSymbology(
      Symbology.EAN13UPCA,
    );
    symbologySettingsEAN13UPCA.activeSymbolCounts = [
      7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    ];

    // Create new barcode capture mode with the settings from above.
    const barcodeCapture = BarcodeCapture.forContext(
      dataCaptureContext,
      settings,
    );

    // Register a listener to get informed whenever a new barcode got recognized.
    const barcodeCaptureListener = {
      didScan: (_: BarcodeCapture, session: BarcodeCaptureSession) => {
        const barcode = session.newlyRecognizedBarcode;
        if (barcode == null) {
          return;
        }

        // const symbology = new SymbologyDescription(barcode.symbology);

        setIsBarcodeCaptureEnabled(false);

        navigation.pop();
        navigation.navigate(Config.Routes.ScannedProduct, {
          data: barcode.data,
        });
      },
    };

    // Add the listener to the barcode capture context.
    barcodeCapture.addListener(barcodeCaptureListener);

    const overlay = BarcodeCaptureOverlay.withBarcodeCaptureForViewWithStyle(
      barcodeCapture,
      null,
      BarcodeCaptureOverlayStyle.Frame,
    );
    overlay.viewfinder = new RectangularViewfinder(
      RectangularViewfinderStyle.Square,
      RectangularViewfinderLineStyle.Light,
    );
    viewRef.current?.addOverlay(overlay);
    viewRef.current?.addControlWithAnchorAndOffset(
      new TorchSwitchControl(),
      Anchor.TopRight,
      new PointWithUnit(
        new NumberWithUnit(100, MeasureUnit.DIP),
        new NumberWithUnit(50, MeasureUnit.DIP),
      ),
    );
    viewRef.current?.addControlWithAnchorAndOffset(
      new ZoomSwitchControl(),
      Anchor.TopLeft,
      new PointWithUnit(
        new NumberWithUnit(100, MeasureUnit.DIP),
        new NumberWithUnit(50, MeasureUnit.DIP),
      ),
    );
    setBarcodeCaptureMode(barcodeCapture);
  };
  const startCapture = async () => {
    if (lastCommand.current === 'startCapture') {
      return;
    }
    lastCommand.current = 'startCapture';
    startCamera();
    setIsBarcodeCaptureEnabled(true);
  };

  const stopCapture = () => {
    if (lastCommand.current === 'stopCapture') {
      return;
    }
    lastCommand.current = 'stopCapture';
    setIsBarcodeCaptureEnabled(false);
    stopCamera();
  };

  const startCamera = () => {
    setCameraState(FrameSourceState.On);
  };

  const stopCamera = () => {
    if (camera) {
      setCameraState(FrameSourceState.Off);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Components.WBHeader onBackPress={navigation.pop} />
      <DataCaptureView
        context={dataCaptureContext}
        ref={viewRef}
        style={styles.flex1}
      />
    </SafeAreaView>
  );
}
