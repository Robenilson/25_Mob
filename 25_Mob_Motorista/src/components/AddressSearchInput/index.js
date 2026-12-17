// src/components/AddressSearchInput/index.js
// ============================================================================
// Input de endereço com autocomplete via Google Places API (New).
// Interface pública (onPlaceSelected) preservada.
// ============================================================================
import { useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import GooglePlacesTextInput from 'react-native-google-places-textinput';
import { GOOGLE_MAPS_API_KEY } from '../../config/maps';

/** @typedef {import('../../types').PlaceDetails} PlaceDetails */

/**
 * Converte o objeto retornado pelo GooglePlacesTextInput (Places API New)
 * para o formato PlaceDetails usado no app.
 */
function mapToPlaceDetails(place) {
  const details = place.details ?? {};
  const comps = details.addressComponents ?? [];

  const get = (type, fallback = '') =>
    comps.find((c) => c.types.includes(type))?.longText ?? fallback;

  const getShort = (type, fallback = '') =>
    comps.find((c) => c.types.includes(type))?.shortText ?? fallback;

  return {
    placeId: place.placeId ?? place.id ?? '',
    name: details.displayName?.text ?? place.mainText ?? '',
    formattedAddress: details.formattedAddress ?? place.text?.text ?? '',
    address: {
      rua: get('route') || get('street_address') || '',
      bairro: get('sublocality_level_1') || get('sublocality') || '',
      cidade:
        get('administrative_area_level_2') ||
        get('locality') ||
        get('postal_town') ||
        '',
      estado: getShort('administrative_area_level_1') || '',
    },
    coords: {
      latitude: details.location?.latitude ?? 0,
      longitude: details.location?.longitude ?? 0,
    },
  };
}

export default function AddressSearchInput({
  placeholder = 'Digite o endereço',
  onPlaceSelected,
  currentCoords,
  minLength = 2,
}) {
  const ref = useRef(null);

  return (
    <View style={styles.wrapper}>
      <GooglePlacesTextInput
        ref={ref}
        apiKey={GOOGLE_MAPS_API_KEY}
        placeHolderText={placeholder}
        onPlaceSelect={(place) => {
          onPlaceSelected(mapToPlaceDetails(place));
          ref.current?.clear();
        }}
        languageCode="pt-BR"
        includedRegionCodes={['br']}
        minCharsToFetch={minLength}
        debounceDelay={300}
        fetchDetails
        detailsFields={[
          'addressComponents',
          'formattedAddress',
          'location',
          'displayName',
        ]}
        locationBias={
          currentCoords
            ? {
                circle: {
                  center: {
                    latitude: currentCoords.latitude,
                    longitude: currentCoords.longitude,
                  },
                  radius: 50000, // 50 km
                },
              }
            : undefined
        }
        style={autocompleteStyles}
        scrollEnabled={false}
        nestedScrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
});

const autocompleteStyles = {
  container: { flex: 0 },
  input: {
    backgroundColor: '#F2F2F2',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#000',
    height: 44,
    marginVertical: 0,
  },
  suggestionsContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginTop: 4,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  suggestionItem: { paddingVertical: 10, paddingHorizontal: 14 },
  suggestionText: {
    main: { fontSize: 15, color: '#1A1A1A', fontWeight: '600' },
    secondary: { fontSize: 12, color: '#777', marginTop: 2 },
  },
  placeholder: { color: '#8A8A8A' },
};