import React, { ReactNode, CSSProperties } from 'react';
import clsx from 'clsx';
import CpanelIcon from "@site/src/components/CpanelIcon";
import data from '@site/src/components/_data/tools';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';

type ToolCard = {
    tool: string;
    title: null | string;
    desc: null | string;
    category: null | string;
    classname: null | string;
    href: null | string;
}


const cpanelTools = data.cpanelTool;

const toolDocLabel = {
    fr: "Documentation de l'outil ",
    es: "Documentación de la herramienta ",
    en: "Tool documentation: ",
};

export default function ToolCard ({tool}: ToolCard) {
    const {i18n: {currentLocale}} = useDocusaurusContext();
    const locale = (currentLocale === 'es' || currentLocale === 'en') ? currentLocale : 'fr';

    if(cpanelTools[tool] === undefined){
        throw new Error(`"${tool}"  is not a valid value for <ToolCard />.\n\nThe possible values are : ${Object.keys(cpanelTools).join(', ')}\n`);
    }

    const _name = cpanelTools[tool].name[locale] || cpanelTools[tool].name.fr;
    const _titlename = (toolDocLabel[locale] || toolDocLabel.fr) + _name;
    const toolPath = cpanelTools[tool].to.endsWith('/') ? cpanelTools[tool].to : cpanelTools[tool].to + '/';
    const _href = useBaseUrl(toolPath);
    const _icon = cpanelTools[tool].icon;
    const _desc = cpanelTools[tool].desc[locale] || cpanelTools[tool].desc.fr;
    const _cat = cpanelTools[tool].cat;
    const _catName = _cat.name[locale] || _cat.name.fr;
    const _offers = cpanelTools[tool].offers;

    let _offersHtml = [];
    for (let i = 0; i < _offers.length; i++) {
        const offerName = _offers[i].name[locale] || _offers[i].name.fr;
        _offersHtml.push(<span key={'k' + i} className="badge">{offerName}</span>);
    }

    return (
        <a href={_href} title={_titlename} className={clsx('card', 'clickable-card', 'tool-card')}>
            <div className="card__body">
                <div className="icon-img">
                    <CpanelIcon tool={_icon} title={_name}/>
                </div>
                <div className="tool-desc">
                    <h3>{_name}</h3>
                    <p>{_desc}</p>
                    {_offersHtml}
                </div>
            </div>
            <div className="card__footer">
                <nav aria-label="breadcrumbs">
                    <ul className="breadcrumbs breadcrumbs--sm">
                        <li className="breadcrumbs__item">
                            <span className="breadcrumbs__link">cPanel</span>
                        </li>
                        <li className="breadcrumbs__item">
                            <span className="breadcrumbs__link">{_catName}</span>
                        </li>
                        <li className="breadcrumbs__item breadcrumbs__item--active">
                            <span className="breadcrumbs__link">{_name}</span>
                        </li>
                    </ul>
                </nav>

            </div>
        </a>
    );
}
