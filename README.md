# Zoyot Bladi

[Visiter le site](https://zoyotbladi.vercel.app)

Site de présentation des huiles Zoyot Bladi en français et en arabe. Les pages, styles, scripts et ressources sont servis directement depuis la racine du dépôt, sans étape de compilation.

## Aperçu local

Depuis la racine du dépôt, lancer `python3 -m http.server 8000` et ouvrir http://localhost:8000.

Les licences des polices sont disponibles dans `assets/licenses/`.

## Commandes WhatsApp

Le site conserve l’envoi manuel tant que les paramètres de la fonction `/api/orders` sont absents. En mode automatique, le serveur transmet les commandes à la boutique, jamais au numéro saisi par un visiteur. Un envoi accepté par Meta ne garantit pas la livraison sur le téléphone. Aucune base de données ne conserve les commandes.

### Mise en service

1. Dans [WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview), configurer un expéditeur Cloud API distinct du destinataire de la boutique, +212 657 263 210. Vérifier le consentement du destinataire et les conditions de facturation.
2. Faire approuver un [modèle de message](https://www.postman.com/meta/whatsapp-business-platform/request/o65u5m5/send-message-template-text) en français (`fr`), avec sept paramètres de corps positionnels, sans en-tête dynamique. Exemple de corps à soumettre sous le nom `zoyot_commande` avec des exemples fictifs pour chaque variable.

```text
Nouvelle commande Zoyot Bladi — {{1}}
Nom — {{2}}
Téléphone — {{3}}
Ville — {{4}}
Adresse — {{5}}
Articles — {{6}}
Total — {{7}} DH
Livraison gratuite en 24 à 48 h. Paiement à la livraison.
```

3. Dans les paramètres du projet Vercel, ajouter les trois variables de production ci-dessous et redéployer. Ne jamais enregistrer le jeton dans le dépôt ou le navigateur.

| Variable | Valeur |
| --- | --- |
| WHATSAPP_TOKEN | Jeton sensible du système Meta disposant de la permission whatsapp_business_messaging |
| WHATSAPP_PHONE_NUMBER_ID | Identifiant numérique de l’expéditeur dans Meta |
| WHATSAPP_ORDER_TEMPLATE | Nom du modèle approuvé, par exemple zoyot_commande |

4. Contrôler `GET /api/orders`. Le résultat `automatic: true` signale la présence des paramètres, sans valider les droits ni la livraison. Avant une campagne, vérifier la réception sur le téléphone avec une commande de test autorisée. Les limites par IP et par référence ne couvrent qu’une instance de la fonction. Configurer une limite globale au pare-feu pour plafonner les envois facturables.

En cas de refus du prestataire, le client peut utiliser l’envoi manuel. Si l’état reste incertain, il peut vérifier la référence auprès de la boutique avant de recommencer.
