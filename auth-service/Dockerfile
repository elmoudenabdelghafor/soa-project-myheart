FROM quay.io/keycloak/keycloak:23.0.7

# Enable health and metrics support
ENV KC_HEALTH_ENABLED=true
ENV KC_METRICS_ENABLED=true

# Start Keycloak in optimized production mode
ENTRYPOINT ["/opt/keycloak/bin/kc.sh", "start", "--optimized"]
