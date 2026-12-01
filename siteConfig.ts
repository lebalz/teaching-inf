// This file is never changed by teaching-dev.
// Use it to override or extend your app configuration.
import { VersionOptions } from '@docusaurus/plugin-content-docs';
import { GlobExcludeDefault } from '@docusaurus/utils';
import { mdiSourceCommit } from '@mdi/js';
import type { PluginOptions as PyodidePluginOptions } from '@tdev/pyodide-code/plugin';
import type { SiteConfigProvider } from '@tdev/siteConfig/siteConfig';
import path from 'node:path';
import { themes as prismThemes } from 'prism-react-renderer';
import { githubCmsConfig } from './packages/hfr/github-cms/plugin';
import {
    recommendedBeforeDefaultRemarkPlugins,
    recommendedRehypePlugins,
    recommendedRemarkPlugins
} from './src/siteConfig/markdownPluginConfigs';
import {
    accountSwitcher,
    blog,
    loginProfileButton,
    personalSpaceOverlay,
    requestTarget,
    taskStateOverview
} from './src/siteConfig/navbarItems';
import { brythonCodePluginConfig } from './src/siteConfig/pluginConfigs';
import versions from './versions.json' with { type: 'json' };

const GIT_COMMIT_SHA = process.env.GITHUB_SHA || Math.random().toString(36).substring(7);
const BUILD_ARCHIVE = process.env.BUILD_ARCHIVE === 'true';

declare module '@tdev/siteConfig/siteConfig' {
    export interface TdevConfig {
        isArchiveBuild?: boolean;
    }
}

const PROD_EXCLUDE = [...new Set([...GlobExcludeDefault, '**/node_modules/**', 'tdev/**'])];

const ARCHIVE_ALIASES = ['ARCHIVES', 'ARCHIVE'];
const NO_ARCHIVES =
    ARCHIVE_ALIASES.some((alias) => process.env[`NO_${alias}`]) ||
    ARCHIVE_ALIASES.some((alias) => process.env[alias] === 'false' || process.env[alias] === '0');

const EXCLUDE = [
    ...new Set([
        ...GlobExcludeDefault,
        '**/node_modules/**',
        ...(NO_ARCHIVES ? ['**/Archive.nosync/**/*.{md,mdx}'] : [])
    ])
];

const DOCS_INCLUDE = process.env.DOCS_INCLUDE ?? process.env.ONLY ?? process.env.INCLUDE ?? '';

const includedFolders = DOCS_INCLUDE.split(',')
    .map((folder) => folder.trim())
    .filter(Boolean);

const INCLUDE =
    includedFolders.length > 0
        ? {
              include: ['home.mdx', ...includedFolders.map((folder) => `${folder}/**/*.{md,mdx}`)]
          }
        : {};

const VERSIONS: { [version: string]: VersionOptions } = {
    current: {
        label: 'Material',
        banner: 'none'
    }
};
if (!process.env.DOCS_ONLY) {
    versions.forEach((version) => {
        VERSIONS[version] = {
            label: version,
            banner: 'none'
        };
    });
}
const getSiteConfig: SiteConfigProvider = () => {
    const cmsConfig = githubCmsConfig({
        pages: {},
        remarkPlugins: recommendedRemarkPlugins,
        rehypePlugins: recommendedRehypePlugins,
        beforeDefaultRemarkPlugins: recommendedBeforeDefaultRemarkPlugins,
        devOnly: true
    });
    return {
        title: 'Informatik',
        tagline: 'Gymnasium Biel-Seeland',
        url: 'https://inf.gbsl.website',
        gitHub: {
            orgName: 'lebalz',
            projectName: 'teaching-inf'
        },
        siteStyles: ['website/css/custom.scss'],
        socialCard: 'img/social-card.png',
        logo: 'img/logo.png',
        personalSpaceDocRootId: 'e1097f86-c945-4c06-81cd-bb52c8811cb8',
        navbarItems: [
            blog,
            taskStateOverview,
            accountSwitcher,
            requestTarget,
            personalSpaceOverlay,
            loginProfileButton,
            ...cmsConfig.navbarItems
        ],
        showEditThisPage: 'teachers',
        showEditThisPageOptions: ['github', 'github-dev', 'cms'],
        editThisPageCmsUrl:
            process.env.NODE_ENV !== 'production' ? '/cms/' : 'https://teaching-dev.gbsl.website/cms',
        editThisPageCmsNewTab: true,
        tdevConfig: {
            taskStateOverview: {
                hideTeachers: true
            },
            excalidraw: {
                excalidoc: true
            },
            isArchiveBuild: BUILD_ARCHIVE
        },
        footer: {
            links: [
                {
                    title: 'Tools',
                    items: [
                        {
                            label: 'VS Code',
                            to: 'https://code.visualstudio.com/'
                        },
                        {
                            label: 'Python',
                            to: 'https://www.python.org/'
                        },
                        {
                            label: 'Excalidraw',
                            to: '/excalidraw'
                        }
                    ]
                },
                {
                    title: 'Links',
                    items: [
                        {
                            label: 'Office 365',
                            to: 'https://office.com'
                        },
                        {
                            label: 'Passwort Zurücksetzen',
                            to: 'https://password.edubern.ch/'
                        },
                        {
                            label: 'Jupyterhub',
                            to: 'https://jupyter.gbsl.website'
                        }
                    ]
                },
                {
                    title: 'Gymnasium',
                    items: [
                        {
                            label: 'GBSL',
                            to: 'https://www.gbsl.ch'
                        },
                        {
                            label: 'ICT Seite',
                            to: 'https://ict.gbsl.website'
                        },
                        {
                            label: 'Intranet',
                            to: 'https://erzbe.sharepoint.com/sites/GYMB/gbsl'
                        },
                        {
                            label: 'Absenzen',
                            to: 'https://eventoapp.apps.be.ch/OAuth/Authorization/GymBiel/Login?clientId=Portal&redirectUrl=https%3A%2F%2Fevt.apps.be.ch%2F%3Flocale%3Dde-CH&culture_info=de-CH&application_scope=Tutoring&response_type=code&code_challenge_method=S256&code_challenge=_rIhi5eV53WUuPaWZ7eaCFUqp_KoTe6P2Xs2WL5BxeQ'
                        },
                        {
                            label: 'Stundenplan',
                            to: 'https://gym-biel-bienne.webuntis.com/WebUntis/#/basic/login'
                        }
                    ]
                }
            ],
            copyright: `<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de">
                            <div style="display: flex; flex-direction: column; align-items: center;">
                              <img style="height: 1.6em" src="/img/by-nc-sa.eu.svg" alt="CC-BY-NC-SA">
                              <div>
                                Text und Bilder von Balthasar Hofer, Ausnahmen sind gekennzeichnet. 
                              </div>
                            </div>
                          </a>
                          <a 
                            class="badge badge--primary"
                            style="margin-top: 0.5rem;"
                            href="https://github.com/lebalz/teaching-inf/commits/${GIT_COMMIT_SHA}"
                          >
                              <svg viewBox="0 0 24 24" role="presentation" style="width: 0.9rem; height: 0.9rem; transform: translateY(15%) rotate(90deg); transform-origin: center center;"><path d="${mdiSourceCommit}" style="fill: currentcolor;"></path></svg> ${GIT_COMMIT_SHA.substring(0, 7)}
                          </a>`
        },
        themeConfig: {
            algolia: {
                appId: 'P2ENEETR74',
                apiKey: 'e5251468d5a81bb7569048e52f735999',
                indexName: 'inf-gbsl',
                searchPagePath: 'search'
            },
            docs: {
                sidebar: {
                    hideable: true
                }
            },
            prism: {
                theme: prismThemes.github,
                darkTheme: prismThemes.dracula,
                additionalLanguages: ['bash', 'typescript', 'json', 'python', 'armasm']
            }
        },
        scripts: [
            {
                src: 'https://umami.gbsl.website/tell-me.js',
                ['data-website-id']: process.env.UMAMI_ID,
                ['data-domains']: 'inf.gbsl.website',
                async: true,
                defer: true
            }
        ],
        plugins: [
            brythonCodePluginConfig(),
            [
                require.resolve('@tdev/pyodide-code/plugin'),
                {
                    extensions: [
                        path.join(__dirname, 'website/pyodide/clock'),
                        path.join(__dirname, 'website/pyodide/cookie-klicker'),
                        path.join(__dirname, 'website/pyodide/icon-game'),
                        path.join(__dirname, 'website/pyodide/led_control'),
                        path.join(__dirname, 'website/pyodide/grid')
                    ]
                } satisfies PyodidePluginOptions
            ],
            () => {
                return {
                    name: 'yaml-loader-config',
                    configureWebpack(config, isServer, { currentBundler }) {
                        return {
                            module: {
                                rules: [
                                    {
                                        test: /\.ya?ml$/,
                                        use: 'yaml-loader'
                                    }
                                ]
                            }
                        };
                    }
                };
            },
            ...cmsConfig.plugins
        ],
        docs: {
            versions: VERSIONS,
            lastVersion: 'current',
            routeBasePath: '/',
            exclude: process.env.NODE_ENV === 'production' ? PROD_EXCLUDE : EXCLUDE,
            ...INCLUDE,
            showLastUpdateTime: true,
            includeCurrentVersion: true,
            sidebarCollapsible: true
        },
        dynamicRoutes: [...cmsConfig.dynamicRoutes],
        blog: {},
        apiDocumentProviders: [
            require.resolve('@tdev/netpbm-graphic/register'),
            require.resolve('@tdev/text-message/register'),
            require.resolve('@tdev/pyodide-code/register'),
            require.resolve('@tdev/brython-code/register'),
            require.resolve('@tdev/webserial/register'),
            require.resolve('@tdev/page-read-check/register'),
            ...cmsConfig.apiDocumentProviders
        ]
    };
};

export default getSiteConfig;
