/**
 * Quick explanation about this file.
 *
 * cPanel create two sprites of all the tools icons : one for the PNG, one for the SVG
 * We retrieved the sprite image and CSS code associated with it (see sprite.css).
 *
 * On the Doc, we want to have some reusable modules (like a card) to display a cPanel tools.
 * And we want it to be consistent and easy to use / easy to update later.
 *
 * So we are using the CSS class name of the sprite as the "name" of the tool.
 * For example the CSS classname of one the tool will be : icon-imunify-antivirus
 * And for us, here, we'll call this tool "imunify-antivirus".
 *
 * And we'll have all the data associated with this tool here :
 * - Translated name and description (fr, es, en)
 * - On which category the tools appear on cPanel
 * - Link to the related page doc
 * - On which offers the tool is available
 *
 * Then we'll create component that will re-use all of this data.
 */

type LocaleStrings = {
    name: string;
    desc: string;
};

type CategoryLocale = {
    name: string;
};

const cpanelCategories = {
   security: {
       name: {fr: 'Sécurité', es: 'Seguridad', en: 'Security'},
       icon: 'security', to: '/cpanel/securite'
   },
   o2switch: {
       name: {fr: 'O2switch', es: 'O2switch', en: 'O2switch'},
       icon: 'o2switch-tiger', to: '/cpanel/o2switch'
   },
   email: {
       name: {fr: 'Email', es: 'Correo electrónico', en: 'Email'},
       icon: 'email', to: '/cpanel/email'
   },
   files: {
       name: {fr: 'Fichiers', es: 'Archivos', en: 'Files'},
       icon: 'files', to: '/cpanel/fichiers'
   },
   database: {
       name: {fr: 'Bases de données', es: 'Bases de datos', en: 'Databases'},
       icon: 'databases', to: '/cpanel/base-de-donnees'
   },
   domains: {
       name: {fr: 'Domaines', es: 'Dominios', en: 'Domains'},
       icon: 'domaines', to: '/cpanel/domaines'
   },
   metrics: {
       name: {fr: 'Mesures', es: 'Métricas', en: 'Metrics'},
       icon: 'metrics', to: '/cpanel/mesures'
   },
   tools: {
       name: {fr: 'Outils', es: 'Herramientas', en: 'Tools'},
       icon: 'outils', to: '/cpanel/outils'
   },
   software: {
       name: {fr: 'Logiciel', es: 'Software', en: 'Software'},
       icon: 'software', to: '/cpanel/logiciel'
   },
   advanced: {
       name: {fr: 'Avancé', es: 'Avanzado', en: 'Advanced'},
       icon: 'advanced', to: '/cpanel/outils-avances'
   },
   preferences: {
       name: {fr: 'Préférences', es: 'Preferencias', en: 'Preferences'},
       icon: 'preferences', to: '/cpanel/preferences'
   },
   softaculous: {
       name: {fr: 'Softaculous', es: 'Softaculous', en: 'Softaculous'},
       icon: 'group_soft_div', to: '/cpanel/softaculous'
   },
};

const offers = {
    grow: {name: {fr: "Offre Unique Grow", es: "Oferta Única Grow", en: "Unique Plan Grow"}, url:'https://www.o2switch.fr/hebergement-illimite/'},
    cloud: {name: {fr: "Offre Unique Cloud", es: "Oferta Única Cloud", en: "Unique Plan Cloud"}, url:'https://www.o2switch.fr/hebergement-illimite/'},
    pro: {name: {fr: "Offre Unique Pro", es: "Oferta Única Pro", en: "Unique Plan Pro"}, url:'https://www.o2switch.fr/hebergement-illimite/'},
    managed: {name: {fr: 'Serveurs infogérés', es: 'Servidores administrados', en: 'Managed Servers'}, url:'https://www.o2switch.fr/serveurs-dedies/'},
    domains: {name: {fr: 'Domaines', es: 'Dominios', en: 'Domains'}, url:'https://clients.o2switch.fr/domaine/prix-domaines'},
};
const all_offers = [offers.grow, offers.cloud, offers.pro, offers.managed];
const all_shared_hosting = [offers.grow, offers.cloud, offers.pro];


const cpanelTool = {
    'imunify-antivirus': {
        name: {fr: "Antivirus Imunify", es: "Antivirus Imunify", en: "Imunify Antivirus"},
        desc: {
            fr: "Logiciel antivirus qui scanne les fichiers de l'hébergement à la recherche de fichiers malveillants",
            es: "Software antivirus que analiza los archivos del alojamiento en busca de archivos maliciosos",
            en: "Antivirus software that scans hosting files looking for malicious files"
        },
        icon:"imunify-antivirus",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/antivirus-imunify',
        offers: [offers.cloud, offers.pro],
    },
    'o2switch-ipxtender': {
        name: {fr: "ipXtender", es: "ipXtender", en: "ipXtender"},
        desc: {
            fr: "Permet de changer l'adresse IP associée à un nom de domaine afin d'utiliser plusieurs IP différentes sur le même hébergement",
            es: "Permite cambiar la dirección IP asociada a un nombre de dominio para usar varias IP diferentes en el mismo alojamiento",
            en: "Allows changing the IP address associated with a domain name to use multiple different IPs on the same hosting"
        },
        icon:"o2switch-ipxtender",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/ipxtender-hebergement-multi-ips',
        offers: all_offers,
    },
    'o2switch-lscache': {
        name: {fr: "LiteSpeed LSCache", es: "LiteSpeed LSCache", en: "LiteSpeed LSCache"},
        desc: {
            fr: "Améliore la vitesse de chargement des sites en activant un puissant cache serveur : LScache",
            es: "Mejora la velocidad de carga de los sitios activando una potente caché de servidor: LSCache",
            en: "Improves site loading speed by enabling a powerful server cache: LSCache"
        },
        icon:"o2switch-lscache",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/litespeed-cache-webadc',
        offers: all_offers,
    },
    'o2switch-memcached-manager': {
        name: {fr: "Memcached", es: "Memcached", en: "Memcached"},
        desc: {
            fr: "Permet d'activer une instance privée de Memcached qui peut être utilisé pour mettre en cache des données",
            es: "Permite activar una instancia privada de Memcached que puede usarse para almacenar datos en caché",
            en: "Allows activating a private Memcached instance that can be used to cache data"
        },
        icon:"o2switch-memcached-manager",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/memcached',
        offers: all_offers,
    },
    'o2switch-multiple-accounts': {
        name: {fr: "Gestion de mon Univers Web", es: "Gestión de mi Universo Web", en: "Web Universe Management"},
        desc: {
            fr: "Améliore la sécurité et le cloisonnement des sites en permettant la création de sous-compte cPanel",
            es: "Mejora la seguridad y el aislamiento de los sitios permitiendo la creación de subcuentas cPanel",
            en: "Improves security and site isolation by allowing the creation of cPanel sub-accounts"
        },
        icon:"o2switch-multiple-accounts",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/univers-web-sous-comptes',
        offers: all_offers,
    },
    'o2switch-pagespeed': {
        name: {fr: "PageSpeed", es: "PageSpeed", en: "PageSpeed"},
        desc: {
            fr: "Permet d'activer des règles Pagespeed qui servent à forcer certaines bonnes pratiques en terme de performance web",
            es: "Permite activar reglas PageSpeed que fuerzan ciertas buenas prácticas en términos de rendimiento web",
            en: "Allows enabling PageSpeed rules that enforce certain web performance best practices"
        },
        icon:"o2switch-pagespeed",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/optimisation-pagespeed',
        offers: all_shared_hosting,
    },
    'o2switch-redis-manager': {
        name: {fr: "Redis", es: "Redis", en: "Redis"},
        desc: {
            fr: "Permet d'activer une instance privée de Redis qui peut être utilisé comme système de cache sur des applications",
            es: "Permite activar una instancia privada de Redis que puede usarse como sistema de caché en aplicaciones",
            en: "Allows activating a private Redis instance that can be used as a caching system for applications"
        },
        icon:"o2switch-redis-manager",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/redis',
        offers: all_offers,
    },
    'o2switch-ssl-certificate': {
        name: {fr: "Status SSL", es: "Estado SSL", en: "SSL Status"},
        desc: {
            fr: "Permet de vérifier la validité des certificats SSL sur les noms de domaines hébergés",
            es: "Permite verificar la validez de los certificados SSL en los nombres de dominio alojados",
            en: "Allows checking the validity of SSL certificates on hosted domain names"
        },
        icon:"o2switch-ssl-certificate",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/securite/status-certificat-ssl',
        offers: all_offers,
    },
    'o2switch-tiger-protect': {
        name: {fr: "TigerProtect", es: "TigerProtect", en: "TigerProtect"},
        desc: {
            fr: "Permet de personnaliser les règles de sécurités en place l'hébergement web",
            es: "Permite personalizar las reglas de seguridad del alojamiento web",
            en: "Allows customizing the security rules on the web hosting"
        },
        icon:"o2switch-tiger-protect",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/tiger-protect-waf',
        offers: all_offers,
    },
    'o2switch-wp-tiger': {
        name: {fr: "WPTiger", es: "WPTiger", en: "WPTiger"},
        desc: {
            fr: "WPTiger est une boite à outils pour faciliter l'administration et gestion de sites WordPress",
            es: "WPTiger es una caja de herramientas para facilitar la administración y gestión de sitios WordPress",
            en: "WPTiger is a toolbox to facilitate WordPress site administration and management"
        },
        icon:"o2switch-wp-tiger",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/wptiger',
        offers: all_offers,
    },
    'o2switch-xtrem-cache': {
        name: {fr: "xtremCache", es: "xtremCache", en: "xtremCache"},
        desc: {
            fr: "Améliore la vitesse de chargement des sites en permettant l'activation d'un puissant cache serveur Varnish",
            es: "Mejora la velocidad de carga de los sitios permitiendo la activación de una potente caché de servidor Varnish",
            en: "Improves site loading speed by enabling a powerful Varnish server cache"
        },
        icon:"o2switch-xtrem-cache",
        cat: cpanelCategories.o2switch,
        to: '/cpanel/o2switch/xtremcache-varnish',
        offers: all_offers,
    },
    'soft_div_icons': {
        name: {fr: "Softaculous App Installer", es: "Softaculous App Installer", en: "Softaculous App Installer"},
        desc: {
            fr: "Lance l'outil softaculous qui permet d'installer un grand nombre de CMS de manière quasi-automatique",
            es: "Inicia la herramienta Softaculous que permite instalar una gran cantidad de CMS de forma casi automática",
            en: "Launches the Softaculous tool that allows installing a large number of CMS almost automatically"
        },
        icon:"soft_div_icons",
        cat: cpanelCategories.software,
        to: '/cpanel/outils/installateur-softaculous',
        offers: all_offers,
    },
    'address_importer': {
        name: {fr: "Importation d'adresses", es: "Importación de direcciones", en: "Address Importer"},
        desc: {
            fr: "Permet de créer en masse des adresses emails et redirections via une importation à partir d'un fichier CSV ou Excel",
            es: "Permite crear en masa direcciones de correo electrónico y redirecciones mediante la importación desde un archivo CSV o Excel",
            en: "Allows bulk creation of email addresses and redirects by importing from a CSV or Excel file"
        },
        icon:"address_importer",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/import-massif-compte-email',
        offers: all_offers,
    },
    'apache_spam_assassin': {
        name: {fr: "Comportement Antispam", es: "Comportamiento antispam", en: "Antispam Behavior"},
        desc: {
            fr: "Permet de gérer l'antispam, en désactivant le trie automatique des emails en spam ou en désactivant totalement l'antispam",
            es: "Permite gestionar el antispam, desactivando la clasificación automática de correos como spam o desactivando totalmente el antispam",
            en: "Allows managing antispam by disabling automatic spam sorting or completely disabling antispam"
        },
        icon:"apache_spam_assassin",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/filtre-antispam',
        offers: all_offers,
    },
    'api_tokens': {
        name: {fr: "API Tokens", es: "Tokens de API", en: "API Tokens"},
        desc: {
            fr: "Permet de créer des Tokens d'API afin d'utiliser l'API de cPanel sans avoir à requérir l'identifiant et mot de passe du compte",
            es: "Permite crear tokens de API para usar la API de cPanel sin necesidad del usuario y contraseña de la cuenta",
            en: "Allows creating API tokens to use the cPanel API without requiring the account username and password"
        },
        icon:"api_tokens",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/token-api-cpanel',
        offers: all_offers,
    },
    'autoresponders': {
        name: {fr: "Répondeur automatique", es: "Respuesta automática", en: "Auto Responder"},
        desc: {
            fr: "Permet d'ajouter un répondeur sur votre adresse email (email \"type\" envoyé automatiquement en réponse aux emails reçus)",
            es: "Permite añadir una respuesta automática en su dirección de correo electrónico (correo tipo enviado automáticamente en respuesta a los correos recibidos)",
            en: "Allows adding an auto-responder to your email address (template email automatically sent in response to received emails)"
        },
        icon:"autoresponders",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/repondeur-automatique',
        offers: all_offers,
    },
    'awstats': {
        name: {fr: "AWStats", es: "AWStats", en: "AWStats"},
        desc: {
            fr: "Permet de consulter vos statistiques de fréquentation, généré à partir des logs d'accès serveur",
            es: "Permite consultar sus estadísticas de tráfico, generadas a partir de los registros de acceso del servidor",
            en: "Allows viewing your traffic statistics, generated from server access logs"
        },
        icon:"awstats",
        cat: cpanelCategories.metrics,
        to: '/cpanel/mesures/analytics-awstats',
        offers: all_offers,
    },
    'bandwidth': {
        name: {fr: "Bande passante", es: "Ancho de banda", en: "Bandwidth"},
        desc: {
            fr: "Permet de consulter vos statistiques de fréquentation",
            es: "Permite consultar sus estadísticas de tráfico",
            en: "Allows viewing your traffic statistics"
        },
        icon:"bandwidth",
        cat: cpanelCategories.metrics,
        to: '/cpanel/mesures/usage-bande-passante',
        offers: all_offers,
    },
    'boxtrapper': {
        name: {fr: "BoxTrapper", es: "BoxTrapper", en: "BoxTrapper"},
        desc: {
            fr: "Permet d'ajouter un filtre antispam qui envoie un email avec un lien de confirmation pour chaque mail reçu",
            es: "Permite añadir un filtro antispam que envía un correo con un enlace de confirmación por cada correo recibido",
            en: "Allows adding an antispam filter that sends an email with a confirmation link for each received email"
        },
        icon:"boxtrapper",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/antispam-boxtrapper',
        offers: all_offers,
    },
    'calendar_and_contacts': {
        name: {fr: "Calendriers et contacts", es: "Calendarios y contactos", en: "Calendars and Contacts"},
        desc: {
            fr: "Permet de créer des calendriers et contacts synchronisables avec des logiciels de messageries",
            es: "Permite crear calendarios y contactos sincronizables con clientes de correo electrónico",
            en: "Allows creating calendars and contacts that can be synced with email clients"
        },
        icon:"calendar_and_contacts",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/calendrier-contact-email',
        offers: all_offers,
    },
    'change_language': {
        name: {fr: "Modifier la langue", es: "Cambiar el idioma", en: "Change Language"},
        desc: {
            fr: "Permet de changer la langue de l'interface de cPanel",
            es: "Permite cambiar el idioma de la interfaz de cPanel",
            en: "Allows changing the cPanel interface language"
        },
        icon:"change_language",
        cat: cpanelCategories.preferences,
        to: '/cpanel/preferences/langage',
        offers: all_offers,
    },
    'change_password': {
        name: {fr: "Mot de passe et sécurité", es: "Contraseña y seguridad", en: "Password and Security"},
        desc: {
            fr: "Permet de changer le mot de passe de votre hébergement",
            es: "Permite cambiar la contraseña de su alojamiento",
            en: "Allows changing your hosting password"
        },
        icon:"change_password",
        cat: cpanelCategories.preferences,
        to: '/cpanel/preferences/mot-de-passe',
        offers: all_offers,
    },
    'contact_information': {
        name: {fr: "Coordonnées", es: "Datos de contacto", en: "Contact Information"},
        desc: {
            fr: "Permet de mettre à jour les préférences de contacts",
            es: "Permite actualizar las preferencias de contacto",
            en: "Allows updating contact preferences"
        },
        icon:"contact_information",
        cat: cpanelCategories.preferences,
        to: '/cpanel/preferences/coordonnees',
        offers: all_offers,
    },
    'cpu_and_concurrent_connection_usage': {
        name: {fr: "Utilisation des ressources", es: "Uso de recursos", en: "Resource Usage"},
        desc: {
            fr: "Permet de consulter la consommation CPU, mémoire et IO de votre hébergement",
            es: "Permite consultar el consumo de CPU, memoria e IO de su alojamiento",
            en: "Allows viewing CPU, memory and IO consumption of your hosting"
        },
        icon:"cpu_and_concurrent_connection_usage",
        cat: cpanelCategories.metrics,
        to: '/cpanel/mesures/suivi-usage-ressources',
        offers: all_offers,
    },
    'cron_jobs': {
        name: {fr: "Tâches Cron", es: "Tareas Cron", en: "Cron Jobs"},
        desc: {
            fr: "Permet de gérer et planifier des tâches qui doivent être exécutées à un interval récurrent",
            es: "Permite gestionar y planificar tareas que deben ejecutarse a intervalos recurrentes",
            en: "Allows managing and scheduling tasks that need to be executed at recurring intervals"
        },
        icon:"cron_jobs",
        cat: cpanelCategories.advanced,
        to: '/cpanel/outils-avances/tache-planifiee-cron',
        offers: all_offers,
    },
    'directory_privacy': {
        name: {fr: "Confidentialité du répertoire", es: "Privacidad del directorio", en: "Directory Privacy"},
        desc: {
            fr: "Permet d'ajouter une protection par mot de passe sur un répertoire accessible depuis une URL",
            es: "Permite añadir una protección con contraseña a un directorio accesible desde una URL",
            en: "Allows adding password protection to a directory accessible from a URL"
        },
        icon:"directory_privacy",
        cat: cpanelCategories.files,
        to: '/cpanel/fichiers/protection-repertoire-web',
        offers: all_offers,
    },
    'disk_usage': {
        name: {fr: "Utilisation du disque", es: "Uso del disco", en: "Disk Usage"},
        desc: {
            fr: "Permet d'observer le niveau d'utilisation du disque de votre hébergement web, dossier par dossier",
            es: "Permite observar el nivel de uso del disco de su alojamiento web, carpeta por carpeta",
            en: "Allows viewing disk usage level of your web hosting, folder by folder"
        },
        icon:"disk_usage",
        cat: cpanelCategories.files,
        to: '/cpanel/fichiers/utilisation-disque',
        offers: all_offers,
    },
    'domains': {
        name: {fr: "Domaines Configurés", es: "Dominios configurados", en: "Configured Domains"},
        desc: {
            fr: "Permet d'associer des noms de domaine supplémentaires sur votre hébergement en le liant à un dossier de votre choix",
            es: "Permite asociar nombres de dominio adicionales a su alojamiento vinculándolos a una carpeta de su elección",
            en: "Allows associating additional domain names to your hosting by linking them to a folder of your choice"
        },
        icon:"domains",
        cat: cpanelCategories.domains,
        to: '/cpanel/domaines/configuration-domaine',
        offers: all_offers,
    },
    'email_accounts': {
        name: {fr: "Comptes de messagerie", es: "Cuentas de correo", en: "Email Accounts"},
        desc: {
            fr: "Permet de créer des adresses emails personnalisées et de gérer les adresses existantes",
            es: "Permite crear direcciones de correo electrónico personalizadas y gestionar las direcciones existentes",
            en: "Allows creating custom email addresses and managing existing ones"
        },
        icon:"email_accounts",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/adresse-email',
        offers: all_offers,
    },
    'email_deliverability': {
        name: {fr: "Authentification", es: "Autenticación", en: "Authentication"},
        desc: {
            fr: "Permet de gérer les configurations DKIM et SPF de votre compte pour améliorer la délivrabilité de vos mails",
            es: "Permite gestionar las configuraciones DKIM y SPF de su cuenta para mejorar la entregabilidad de sus correos",
            en: "Allows managing DKIM and SPF configurations for your account to improve email deliverability"
        },
        icon:"email_deliverability",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/delivrabilite-spf-dkim',
        offers: all_offers,
    },
    'email_disk_usage': {
        name: {fr: "Usage disque email", es: "Uso de disco de correo", en: "Email Disk Usage"},
        desc: {
            fr: "Permet d'observer le niveau d'utilisation du disque pour les comptes emails de votre hébergement web",
            es: "Permite observar el nivel de uso del disco para las cuentas de correo de su alojamiento web",
            en: "Allows viewing disk usage level for email accounts on your web hosting"
        },
        icon:"email_disk_usage",
        cat: cpanelCategories.email,
        to: '/cpanel/emails',
        offers: all_offers,
    },
    'email_filters': {
        name: {fr: "Filtres de messagerie", es: "Filtros de correo", en: "Email Filters"},
        desc: {
            fr: "Permet d'ajouter des filtres de messageries sur une adresse email pour les messages réceptionnés",
            es: "Permite añadir filtros de correo en una dirección de email para los mensajes recibidos",
            en: "Allows adding email filters on an email address for received messages"
        },
        icon:"email_filters",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/filtre-email',
        offers: all_offers,
    },
    'email_routing': {
        name: {fr: "Routage des emails", es: "Enrutamiento de correo", en: "Email Routing"},
        desc: {
            fr: "Permet de contrôler le comportement de l'hébergement concernant la reception des emails d'un nom de domaine",
            es: "Permite controlar el comportamiento del alojamiento respecto a la recepción de correos de un nombre de dominio",
            en: "Allows controlling the hosting behavior regarding email reception for a domain name"
        },
        icon:"email_routing",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/routage-email',
        offers: all_offers,
    },
    'encryption': {
        name: {fr: "Chiffrement", es: "Cifrado", en: "Encryption"},
        desc: {
            fr: "Permet de créer une clé de chiffrement GnuPG",
            es: "Permite crear una clave de cifrado GnuPG",
            en: "Allows creating a GnuPG encryption key"
        },
        icon:"encryption",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/chiffrement-gpg',
        offers: all_offers,
    },
    'error_pages': {
        name: {fr: "Pages d'erreurs", es: "Páginas de error", en: "Error Pages"},
        desc: {
            fr: "Permet de définir des pages d'erreurs personnalisées",
            es: "Permite definir páginas de error personalizadas",
            en: "Allows defining custom error pages"
        },
        icon:"error_pages",
        cat: cpanelCategories.advanced,
        to: '/cpanel/outils-avances/pages-erreurs-personnalises',
        offers: all_offers,
    },
    'errors': {
        name: {fr: "Erreurs", es: "Errores", en: "Errors"},
        desc: {
            fr: "Permet de voir les 300 dernières erreurs remontées par le serveur Web Apache sur vos sites",
            es: "Permite ver los últimos 300 errores reportados por el servidor web Apache en sus sitios",
            en: "Allows viewing the last 300 errors reported by the Apache web server on your sites"
        },
        icon:"errors",
        cat: cpanelCategories.advanced,
        to: '/cpanel/mesures/erreurs-apache',
        offers: all_offers,
    },
    'file_manager': {
        name: {fr: "Gestionnaire de fichiers", es: "Administrador de archivos", en: "File Manager"},
        desc: {
            fr: "Gestionnaire de fichiers vous permet de consulter et d'éditer les fichiers de votre hébergement depuis une interface web",
            es: "El administrador de archivos le permite consultar y editar los archivos de su alojamiento desde una interfaz web",
            en: "File Manager allows you to browse and edit your hosting files from a web interface"
        },
        icon:"file_manager",
        cat: cpanelCategories.files,
        to: '/cpanel/fichiers/gestionnaire-fichiers-web',
        offers: all_offers,
    },
    'forwarders': {
        name: {fr: "Redirecteurs", es: "Redirecciones", en: "Forwarders"},
        desc: {
            fr: "Permet de programmer des renvois (redirections automatiques) pour vos adresses emails",
            es: "Permite configurar reenvíos (redirecciones automáticas) para sus direcciones de correo electrónico",
            en: "Allows setting up forwards (automatic redirects) for your email addresses"
        },
        icon:"forwarders",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/redirecteur-email',
        offers: all_offers,
    },
    'ftp_accounts': {
        name: {fr: "Comptes FTP", es: "Cuentas FTP", en: "FTP Accounts"},
        desc: {
            fr: "Permet de gérer et de créer des comptes FTP, servant à envoyer/recevoir des fichiers sur l'hébergement",
            es: "Permite gestionar y crear cuentas FTP, utilizadas para enviar/recibir archivos en el alojamiento",
            en: "Allows managing and creating FTP accounts, used to send/receive files on the hosting"
        },
        icon:"ftp_accounts",
        cat: cpanelCategories.files,
        to: '/cpanel/fichiers/comptes-ftp',
        offers: all_offers,
    },
    'global_email_filters': {
        name: {fr: "Filtres de messagerie globaux", es: "Filtros de correo globales", en: "Global Email Filters"},
        desc: {
            fr: "Permet de créer des filtres de messageries agissant pour les emails entrants pour l'ensemble des adresses emails du compte d'hébergement",
            es: "Permite crear filtros de correo que actúan sobre los correos entrantes de todas las direcciones de email de la cuenta de alojamiento",
            en: "Allows creating email filters that apply to incoming emails for all email addresses on the hosting account"
        },
        icon:"global_email_filters",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/filtre-email-global',
        offers: all_offers,
    },
    'indexes': {
        name: {fr: "Index", es: "Índices", en: "Indexes"},
        desc: {
            fr: "Permet de personnaliser l'affichage web des fichiers dans un dossier (définir la page d'index, afficher ou non les fichiers)",
            es: "Permite personalizar la visualización web de los archivos en una carpeta (definir la página de índice, mostrar o no los archivos)",
            en: "Allows customizing the web display of files in a folder (set the index page, show or hide files)"
        },
        icon:"indexes",
        cat: cpanelCategories.advanced,
        to: '/cpanel/outils-avances/gestionnaire-index',
        offers: all_offers,
    },
    'ip_blocker': {
        name: {fr: "Bloqueur d'adresses IP", es: "Bloqueador de direcciones IP", en: "IP Blocker"},
        desc: {
            fr: "Permet de bloquer le traffic web venant d'adresses ou plages d'IP sur votre espace d'hébergement",
            es: "Permite bloquear el tráfico web proveniente de direcciones o rangos de IP en su espacio de alojamiento",
            en: "Allows blocking web traffic from IP addresses or ranges on your hosting space"
        },
        icon:"ip_blocker",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/bloqueur-adresse-ip',
        offers: all_offers,
    },
    'jb5': {
        name: {fr: "JetBackup", es: "JetBackup", en: "JetBackup"},
        desc: {
            fr: "Permet d'accéder aux archives effectuées par o2switch et de les restaurer",
            es: "Permite acceder a las copias de seguridad realizadas por o2switch y restaurarlas",
            en: "Allows accessing backups made by o2switch and restoring them"
        },
        icon:"jb5",
        cat: cpanelCategories.files,
        to: '/cpanel/fichiers/sauvegarde-jetbackup',
        offers: all_offers,
    },
    'letsencrypt-cpanel': {
        name: {fr: "Let's Encrypt", es: "Let's Encrypt", en: "Let's Encrypt"},
        desc: {
            fr: "Permet de générer un certificat SSL Let's Encrypt gratuitement",
            es: "Permite generar un certificado SSL Let's Encrypt de forma gratuita",
            en: "Allows generating a free Let's Encrypt SSL certificate"
        },
        icon:"letsencrypt-cpanel",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/lets-encrypt-ssl-gratuit',
        offers: all_offers,
    },
    'lvenodejssel': {
        name: {fr: "Setup Node.js App", es: "Configurar App Node.js", en: "Setup Node.js App"},
        desc: {
            fr: "Permet d'installer une application NodeJS en créant un environnement NodeJS de votre choix (choix de la version, installation des dépendances)",
            es: "Permite instalar una aplicación Node.js creando un entorno Node.js a su elección (elección de versión, instalación de dependencias)",
            en: "Allows installing a Node.js application by creating a Node.js environment of your choice (version selection, dependency installation)"
        },
        icon:"lvenodejssel",
        cat: cpanelCategories.software,
        to: '/cpanel/logiciels/hebergement-nodejs-multi-version',
        offers: all_offers,
    },
    'lvephpsel': {
        name: {fr: "Sélectionner une version de PHP", es: "Seleccionar una versión de PHP", en: "Select PHP Version"},
        desc: {
            fr: "Permet de changer l'environnement PHP de l'hébergement (version de PHP, module, php.ini)",
            es: "Permite cambiar el entorno PHP del alojamiento (versión de PHP, módulos, php.ini)",
            en: "Allows changing the hosting PHP environment (PHP version, modules, php.ini)"
        },
        icon:"lvephpsel",
        cat: cpanelCategories.software,
        to: '/cpanel/logiciels/hebergement-php-multi-version/',
        offers: all_offers,
    },
    'lvepythonsel': {
        name: {fr: "Setup Python App", es: "Configurar App Python", en: "Setup Python App"},
        desc: {
            fr: "Permet d'installer une application Python. L'outil permet de créer un environnement Python avec la version de Python de votre choix.",
            es: "Permite instalar una aplicación Python. La herramienta permite crear un entorno Python con la versión de Python de su elección.",
            en: "Allows installing a Python application. The tool creates a Python environment with the Python version of your choice."
        },
        icon:"lvepythonsel",
        cat: cpanelCategories.software,
        to: '/cpanel/logiciels/hebergement-python-multi-version',
        offers: all_offers,
    },
    'lveresusage': {
        name: {fr: "Utilisation des ressources", es: "Uso de recursos", en: "Resource Usage"},
        desc: {
            fr: "Permet d'observeer la consommation CPU, mémoire et IO de votre hébergement",
            es: "Permite observar el consumo de CPU, memoria e IO de su alojamiento",
            en: "Allows viewing CPU, memory and IO consumption of your hosting"
        },
        icon:"lveresusage",
        cat: cpanelCategories.metrics,
        to: '/cpanel/mesures/suivi-usage-ressources',
        offers: all_offers,
    },
    'lverubysel': {
        name: {fr: "Setup Ruby App", es: "Configurar App Ruby", en: "Setup Ruby App"},
        desc: {
            fr: "Permet d'installer une application Ruby, l'outil génère un environnement Ruby adapté à votre application",
            es: "Permite instalar una aplicación Ruby, la herramienta genera un entorno Ruby adaptado a su aplicación",
            en: "Allows installing a Ruby application, the tool generates a Ruby environment suited to your application"
        },
        icon:"lverubysel",
        cat: cpanelCategories.software,
        to: '/cpanel/logiciels/hebergement-ruby-multi-version',
        offers: all_offers,
    },
    'mailing_lists': {
        name: {fr: "Listes de diffusion", es: "Listas de correo", en: "Mailing Lists"},
        desc: {
            fr: "Permet de créer des listes de diffusions. Outils non supporté officiellement, aucun support sur cet outil. Proposé tel quel.",
            es: "Permite crear listas de correo. Herramienta sin soporte oficial. Se ofrece tal cual.",
            en: "Allows creating mailing lists. Officially unsupported tool, no support provided. Offered as-is."
        },
        icon:"mailing_lists",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/liste-diffusion',
        offers: all_offers,
    },
    'mod_security': {
        name: {fr: "Mod Security", es: "Mod Security", en: "Mod Security"},
        desc: {
            fr: "Permet d'activer/désactiver le WAF (Parefeu applicatif) Mod Security",
            es: "Permite activar/desactivar el WAF (cortafuegos de aplicaciones) Mod Security",
            en: "Allows enabling/disabling the Mod Security WAF (Web Application Firewall)"
        },
        icon:"mod_security",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/mod-security-waf',
        offers: all_offers,
    },
    'mysql_databases': {
        name: {fr: "Bases de données MySQL", es: "Bases de datos MySQL", en: "MySQL Databases"},
        desc: {
            fr: "Permet de créer et gérer des bases de données MySQL ainsi que les utilisateurs et droits",
            es: "Permite crear y gestionar bases de datos MySQL, así como los usuarios y permisos",
            en: "Allows creating and managing MySQL databases as well as users and permissions"
        },
        icon:"mysql_databases",
        cat: cpanelCategories.database,
        to: '/cpanel/bases-de-donnees/mysql',
        offers: all_offers,
    },
    'php_my_admin': {
        name: {fr: "phpMyAdmin", es: "phpMyAdmin", en: "phpMyAdmin"},
        desc: {
            fr: "phpMyAdmin est un outil qui permet de travailler et consulter vos bases de données",
            es: "phpMyAdmin es una herramienta que permite trabajar y consultar sus bases de datos",
            en: "phpMyAdmin is a tool that allows working with and browsing your databases"
        },
        icon:"php_my_admin",
        cat: cpanelCategories.database,
        to: '/cpanel/bases-de-donnees/phpmyadmin',
        offers: all_offers,
    },
    'php_pg_admin': {
        name: {fr: "phpPgAdmin", es: "phpPgAdmin", en: "phpPgAdmin"},
        desc: {
            fr: "L'équivalent de phpMyAdmin pour les bases de données PostgreSQL",
            es: "El equivalente de phpMyAdmin para las bases de datos PostgreSQL",
            en: "The phpMyAdmin equivalent for PostgreSQL databases"
        },
        icon:"php_pg_admin",
        cat: cpanelCategories.database,
        to: '/cpanel/bases-de-donnees/phppgadmin',
        offers: all_offers,
    },
    'postgresql_databases': {
        name: {fr: "Base de données PostgreSQL", es: "Base de datos PostgreSQL", en: "PostgreSQL Database"},
        desc: {
            fr: "Permet de créer et gérer des bases de données PostgreSQL",
            es: "Permite crear y gestionar bases de datos PostgreSQL",
            en: "Allows creating and managing PostgreSQL databases"
        },
        icon:"postgresql_databases",
        cat: cpanelCategories.database,
        to: '/cpanel/bases-de-donnees/postgresql',
        offers: all_offers,
    },
    'raw_access': {
        name: {fr: "Accès brut", es: "Acceso bruto", en: "Raw Access"},
        desc: {
            fr: "Permet de consulter les logs d'accès brut (apache) de vos sites",
            es: "Permite consultar los registros de acceso bruto (Apache) de sus sitios",
            en: "Allows viewing the raw access logs (Apache) of your sites"
        },
        icon:"raw_access",
        cat: cpanelCategories.metrics,
        to: '/cpanel/mesures/log-acces-brut',
        offers: all_offers,
    },
    'redirects': {
        name: {fr: "Redirections", es: "Redirecciones", en: "Redirects"},
        desc: {
            fr: "Permet de créer et gérer les redirections de noms de domaines ou pages",
            es: "Permite crear y gestionar las redirecciones de nombres de dominio o páginas",
            en: "Allows creating and managing domain name or page redirects"
        },
        icon:"redirects",
        cat: cpanelCategories.domains,
        to: '/cpanel/domaines/redirection-domaine',
        offers: all_offers,
    },
    'remote_mysql': {
        name: {fr: "MySQL distant", es: "MySQL remoto", en: "Remote MySQL"},
        desc: {
            fr: "Permet de configurer des exceptions pour autoriser l'accès à distances aux bases MySQL",
            es: "Permite configurar excepciones para autorizar el acceso remoto a las bases de datos MySQL",
            en: "Allows configuring exceptions to authorize remote access to MySQL databases"
        },
        icon:"remote_mysql",
        cat: cpanelCategories.database,
        to: '/cpanel/bases-de-donnees/mysql-distant',
        offers: all_offers,
    },
    'softaculous': {
        name: {fr: "Softaculous Apps Installer", es: "Softaculous Apps Installer", en: "Softaculous Apps Installer"},
        desc: {
            fr: "Lance l'outil softaculous qui permet d'installer un grand nombre de CMS de manière quasi-automatique",
            es: "Inicia la herramienta Softaculous que permite instalar una gran cantidad de CMS de forma casi automática",
            en: "Launches the Softaculous tool that allows installing a large number of CMS almost automatically"
        },
        icon:"softaculous",
        cat: cpanelCategories.software,
        to: '/cpanel/outils/installateur-softaculous',
        offers: all_offers,
    },
    'ssh-whitelist': {
        name: {fr: "Autorisation SSH", es: "Autorización SSH", en: "SSH Authorization"},
        desc: {
            fr: "Vous permet de placer votre adresse IP (ou un domaine) en liste blanche sur le parefeu (pour SSH par exemple)",
            es: "Le permite añadir su dirección IP (o un dominio) a la lista blanca del cortafuegos (para SSH, por ejemplo)",
            en: "Allows whitelisting your IP address (or a domain) on the firewall (for SSH, for example)"
        },
        icon:"ssh-whitelist",
        cat: cpanelCategories.tools,
        to: '/cpanel/outils/exception-parefeu',
        offers: all_offers,
    },
    'ssl_tls': {
        name: {fr: "SSL/TLS", es: "SSL/TLS", en: "SSL/TLS"},
        desc: {
            fr: "Permet de créer et gérer vos certificats SSL pour vos sites (HTTPS)",
            es: "Permite crear y gestionar sus certificados SSL para sus sitios (HTTPS)",
            en: "Allows creating and managing your SSL certificates for your sites (HTTPS)"
        },
        icon:"ssl_tls",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/certificat-ssl',
        offers: all_offers,
    },
    'subdomains': {
        name: {fr: "Sous-Domaines", es: "Subdominios", en: "Subdomains"},
        desc: {
            fr: "Permet de créer et gérer des sous domaines",
            es: "Permite crear y gestionar subdominios",
            en: "Allows creating and managing subdomains"
        },
        icon:"subdomains",
        cat: cpanelCategories.domains,
        to: '/cpanel/domaines/configuration-sous-domaine',
        offers: all_offers,
    },
    'terminal': {
        name: {fr: "Terminal", es: "Terminal", en: "Terminal"},
        desc: {
            fr: "Permet d'accéder en SSH sur votre hébergement à partir de cPanel via votre navigateur web",
            es: "Permite acceder por SSH a su alojamiento desde cPanel a través de su navegador web",
            en: "Allows SSH access to your hosting from cPanel through your web browser"
        },
        icon:"terminal",
        cat: cpanelCategories.advanced,
        to: '/cpanel/outils-avances/terminal-ssh-web',
        offers: all_offers,
    },
    'tls_status': {
        name: {fr: "Status SSL/TLS", es: "Estado SSL/TLS", en: "SSL/TLS Status"},
        desc: {
            fr: "Permet de vérifier la validité des certificats SSL sur les noms de domaines hébergés",
            es: "Permite verificar la validez de los certificados SSL en los nombres de dominio alojados",
            en: "Allows checking the validity of SSL certificates on hosted domain names"
        },
        icon:"tls_status",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/status-certificat-ssl',
        offers: all_offers,
    },
    'track_delivery': {
        name: {fr: "Suivre la remise", es: "Seguimiento de entrega", en: "Track Delivery"},
        desc: {
            fr: "Permet de vérifier qu'un email a bien été émis correctement en consultant les logs récents",
            es: "Permite verificar que un correo ha sido emitido correctamente consultando los registros recientes",
            en: "Allows verifying that an email was sent correctly by checking recent logs"
        },
        icon:"track_delivery",
        cat: cpanelCategories.email,
        to: '/cpanel/emails/suivi-remise-log-email',
        offers: all_offers,
    },
    'two_factor_authentication': {
        name: {fr: "Authentification à deux facteurs", es: "Autenticación de dos factores", en: "Two-Factor Authentication"},
        desc: {
            fr: "Permet d'activer l'authentification à deux facteurs pour la connexion sur votre espace d'hébergement",
            es: "Permite activar la autenticación de dos factores para la conexión a su espacio de alojamiento",
            en: "Allows enabling two-factor authentication for connecting to your hosting space"
        },
        icon:"two_factor_authentication",
        cat: cpanelCategories.security,
        to: '/cpanel/securite/authentification-mfa/',
        offers: all_offers,
    },
    'version_control': {
        name: {fr: "Git Version Control", es: "Git Version Control", en: "Git Version Control"},
        desc: {
            fr: "Permet de créer et gérer des dépôts GIT sur l'hébergement via GitWeb",
            es: "Permite crear y gestionar repositorios Git en el alojamiento a través de GitWeb",
            en: "Allows creating and managing Git repositories on the hosting via GitWeb"
        },
        icon:"version_control",
        cat: cpanelCategories.files,
        to: '/cpanel/fichiers/gitweb/',
        offers: all_offers,
    },
    'visitors': {
        name: {fr: "Visiteurs", es: "Visitantes", en: "Visitors"},
        desc: {
            fr: "Permet d'afficher les 1000 dernières visites d'un site hébergé",
            es: "Permite mostrar las últimas 1000 visitas de un sitio alojado",
            en: "Allows displaying the last 1000 visits to a hosted site"
        },
        icon:"visitors",
        cat: cpanelCategories.metrics,
        to: '/cpanel/mesures/visiteurs',
        offers: all_offers,
    },
    'zone_editor': {
        name: {fr: "Zone Editor", es: "Editor de zona", en: "Zone Editor"},
        desc: {
            fr: "Outil permettant de gérer les zones DNS des domaines de l'hébergement",
            es: "Herramienta que permite gestionar las zonas DNS de los dominios del alojamiento",
            en: "Tool that allows managing DNS zones for hosting domains"
        },
        icon:"zone_editor",
        cat: cpanelCategories.domains,
        to: '/cpanel/domaines/editeur-zone-dns',
        offers: all_offers,
    },
};

export default {
    cpanelCategories: cpanelCategories,
    offers: offers,
    cpanelTool: cpanelTool,
};
