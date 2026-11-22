// src/components/Map/index.tsx
import { forwardRef } from 'react';
import MapView, { Marker, Polyline, type MapViewProps } from 'react-native-maps';

type LatLng = { latitude: number; longitude: number };

interface AppMapProps extends MapViewProps {
  route?: LatLng[] | null;
  origin?: LatLng | null;
  destination?: LatLng | null;
}

const AppMap = forwardRef<MapView, AppMapProps>(
  ({ route, origin, destination, children, ...rest }, ref) => {
    return (
      <MapView ref={ref} {...rest}>
        {/* Polyline desenhada com as coords da Routes API */}
        {route && route.length > 1 && (
          <Polyline
            coordinates={route}
            strokeColor="#8155D6"
            strokeWidth={4}
            lineJoin="round"
            lineCap="round"
          />
        )}

        {origin && <Marker coordinate={origin} pinColor="green" title="Embarque" />}
        {destination && <Marker coordinate={destination} pinColor="red" title="Destino" />}

        {children}
      </MapView>
    );
  },
);

AppMap.displayName = 'AppMap';
export default AppMap;