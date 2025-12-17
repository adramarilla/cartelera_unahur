import Keycloak from 'keycloak-js';

const keycloakConfig = {
  url: 'http://keycloak.local',
  realm: 'cartelera',
  clientId: 'cartelera-client'
};

const keycloak = new Keycloak(keycloakConfig);


export default keycloak;
