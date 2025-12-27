import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/AI-book/__docusaurus/debug',
    component: ComponentCreator('/AI-book/__docusaurus/debug', '02c'),
    exact: true
  },
  {
    path: '/AI-book/__docusaurus/debug/config',
    component: ComponentCreator('/AI-book/__docusaurus/debug/config', 'fc8'),
    exact: true
  },
  {
    path: '/AI-book/__docusaurus/debug/content',
    component: ComponentCreator('/AI-book/__docusaurus/debug/content', 'c3b'),
    exact: true
  },
  {
    path: '/AI-book/__docusaurus/debug/globalData',
    component: ComponentCreator('/AI-book/__docusaurus/debug/globalData', '0ee'),
    exact: true
  },
  {
    path: '/AI-book/__docusaurus/debug/metadata',
    component: ComponentCreator('/AI-book/__docusaurus/debug/metadata', 'f61'),
    exact: true
  },
  {
    path: '/AI-book/__docusaurus/debug/registry',
    component: ComponentCreator('/AI-book/__docusaurus/debug/registry', 'dbb'),
    exact: true
  },
  {
    path: '/AI-book/__docusaurus/debug/routes',
    component: ComponentCreator('/AI-book/__docusaurus/debug/routes', 'd48'),
    exact: true
  },
  {
    path: '/AI-book/docs',
    component: ComponentCreator('/AI-book/docs', '88f'),
    routes: [
      {
        path: '/AI-book/docs/module1/',
        component: ComponentCreator('/AI-book/docs/module1/', '3b7'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module1/chapter1',
        component: ComponentCreator('/AI-book/docs/module1/chapter1', '7c6'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module1/chapter2',
        component: ComponentCreator('/AI-book/docs/module1/chapter2', '190'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module2/',
        component: ComponentCreator('/AI-book/docs/module2/', '612'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module2/chapter3',
        component: ComponentCreator('/AI-book/docs/module2/chapter3', '1cd'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module2/chapter4',
        component: ComponentCreator('/AI-book/docs/module2/chapter4', 'cf0'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module2/chapter5',
        component: ComponentCreator('/AI-book/docs/module2/chapter5', '034'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module3/',
        component: ComponentCreator('/AI-book/docs/module3/', 'f24'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module3/chapter6',
        component: ComponentCreator('/AI-book/docs/module3/chapter6', '7a6'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module3/chapter7',
        component: ComponentCreator('/AI-book/docs/module3/chapter7', '3d3'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module4/',
        component: ComponentCreator('/AI-book/docs/module4/', 'bef'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module4/chapter10',
        component: ComponentCreator('/AI-book/docs/module4/chapter10', 'd1f'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module4/chapter8',
        component: ComponentCreator('/AI-book/docs/module4/chapter8', '76c'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module4/chapter9',
        component: ComponentCreator('/AI-book/docs/module4/chapter9', '6ae'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module5/',
        component: ComponentCreator('/AI-book/docs/module5/', '8f3'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module5/chapter11',
        component: ComponentCreator('/AI-book/docs/module5/chapter11', '79a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module5/chapter12',
        component: ComponentCreator('/AI-book/docs/module5/chapter12', '551'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/AI-book/docs/module5/chapter13',
        component: ComponentCreator('/AI-book/docs/module5/chapter13', '157'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/AI-book/',
    component: ComponentCreator('/AI-book/', 'a3f'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
