# Terrifix Keycloak Theme Setup Guide

This guide explains how to install, configure, and customize the Terrifix Keycloak theme, including the login page and forgot password flow, using Docker.

---

## 📁 Project Structure

Theme folder follows the Keycloak theme structure:

```
themes/
└── terrifix-theme/
    └── login/
        ├── login.ftl
        ├── login-reset-password.ftl
        ├── theme.properties
        │
        └── resources/
            ├── css/
            │   ├── styles.css
            │   └── styles-reset-password.css
            │
            └── js/
                ├── login-validation.js
                └── password-toggle.js
```

---

## Docker Configuration

Mount the `themes` directory inside the Keycloak container.

Example `docker-compose.yml`:

```yaml
services:
  keycloak:
    image: quay.io/keycloak/keycloak:26.5
    container_name: keycloak

    command:
      - start-dev #or - start for production
      - --import-realm

    volumes:
      - ./themes:/opt/keycloak/themes

    ports:
      - "6060:8080"
```

The mapping:

```
./themes  --->  /opt/keycloak/themes
```

allows Keycloak to load the custom Terrifix theme.

---

## Verify Theme Installation

After starting Keycloak:

```bash
docker compose up -d keycloak
```

Check that Keycloak can see the theme:

```bash
docker exec -it keycloak ls /opt/keycloak/themes
```

Expected output:

```
terrifix-theme
```

---

## Enable the Theme

1. Open the Keycloak Admin Console:

```
http://localhost:6060/admin
```

2. Select the Terrifix realm.

3. Navigate to:

```
Realm Settings → Themes
```

4. Configure:

```
Login Theme = terrifix-theme
```

5. Click **Save**.

---

## Enable Forgot Password Flow

To enable the forgot password option:

1. Go to:

```


Realm Settings → Login
```

2. Enable:

```
under Login screen customization

✅ Forgot Password
```

3. Click **Save**.

The login page will now display the "Forgot Password?" option.

---

## 🔄 Apply Theme Changes During Development

Keycloak caches themes by default.

For development, disable caching:

```yaml
command:
  - start-dev
  - --spi-theme-static-max-age=-1
  - --spi-theme-cache-themes=false
  - --spi-theme-cache-templates=false
```

Restart Keycloak:

```bash
docker compose restart keycloak
```

Now changes to:

```
themes/terrifix-theme/login/*.ftl
themes/terrifix-theme/login/resources/css/*
```

will appear immediately.

---

## 🧪 Test the Theme

Open:

```
http://localhost:6060/realms/<realm-name>/account
```

or trigger the authentication flow from your application.

Verify:

- ✅ Custom Terrifix login design
- ✅ Custom CSS styles
- ✅ Custom forgot password page
- ✅ Custom JavaScript behavior

---

## 🛠 Troubleshooting

### Theme does not appear in Keycloak

Check the mounted directory:

```bash
docker exec -it keycloak ls /opt/keycloak/themes
```

If `terrifix-theme` is missing:

- Verify the volume path
- Restart the container
- Check Docker permissions

---

### CSS changes are not visible

Try:

```bash
docker compose restart keycloak
```

and clear your browser cache:

```
CMD + SHIFT + R
```

---

### FreeMarker template errors

Check Keycloak logs:

```bash
docker logs -f keycloak
```

Common causes:

- Missing closing HTML tags
- Incorrect `.ftl` syntax
- Missing imported templates
