import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', 'd42'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '45f'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', '1da'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', '185'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '889'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '4ac'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '4f2'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '6b5'),
    routes: [
      {
        path: '/docs/module1/',
        component: ComponentCreator('/docs/module1/', '024'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module1/chapter1',
        component: ComponentCreator('/docs/module1/chapter1', 'e7b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module1/chapter2',
        component: ComponentCreator('/docs/module1/chapter2', '312'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module2/',
        component: ComponentCreator('/docs/module2/', '77a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module2/chapter3',
        component: ComponentCreator('/docs/module2/chapter3', '109'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module2/chapter4',
        component: ComponentCreator('/docs/module2/chapter4', 'c99'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module2/chapter5',
        component: ComponentCreator('/docs/module2/chapter5', '771'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module3/',
        component: ComponentCreator('/docs/module3/', '73e'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module3/chapter6',
        component: ComponentCreator('/docs/module3/chapter6', '9f3'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module3/chapter7',
        component: ComponentCreator('/docs/module3/chapter7', '9cf'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module4/',
        component: ComponentCreator('/docs/module4/', 'fd1'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module4/chapter10',
        component: ComponentCreator('/docs/module4/chapter10', '42c'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module4/chapter8',
        component: ComponentCreator('/docs/module4/chapter8', '75c'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module4/chapter9',
        component: ComponentCreator('/docs/module4/chapter9', 'd3e'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module5/',
        component: ComponentCreator('/docs/module5/', '9ac'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module5/chapter11',
        component: ComponentCreator('/docs/module5/chapter11', '9d3'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module5/chapter12',
        component: ComponentCreator('/docs/module5/chapter12', '437'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/docs/module5/chapter13',
        component: ComponentCreator('/docs/module5/chapter13', '69b'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '4a6'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
