import React, { ReactNode, CSSProperties } from 'react';
import clsx from 'clsx';
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'
import data from '@site/src/components/_data/tools';
import CpanelIcon from "@site/src/components/CpanelIcon";
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';


type PreviewToolCard = {
    tool: string;
}

const cpanelCategories = data.cpanelCategories;
const cpanelTools = data.cpanelTool;

const i18nStrings = {
    fr: { toolDoc: "Documentation de l'outil ", preview: "Aperçu de l'outil ", screenshot: "Capture d'écran de l'outil ", toolLabel: "Outils " },
    es: { toolDoc: "Documentación de la herramienta ", preview: "Vista previa de la herramienta ", screenshot: "Captura de pantalla de la herramienta ", toolLabel: "Herramienta " },
    en: { toolDoc: "Tool documentation: ", preview: "Preview of tool ", screenshot: "Screenshot of tool ", toolLabel: "Tool " },
};

export default function PreviewToolCard ({tool}: PreviewToolCard) {
    const {i18n: {currentLocale}} = useDocusaurusContext();
    const locale = (currentLocale === 'es' || currentLocale === 'en') ? currentLocale : 'fr';
    const strings = i18nStrings[locale] || i18nStrings.fr;

    if(cpanelTools[tool] === undefined){
        throw new Error(`"${tool}"  is not a valid value for <ToolCard />.\n\nThe possible values are : ${Object.keys(cpanelTools).join(', ')}\n`);
    }

    const _name = cpanelTools[tool].name[locale] || cpanelTools[tool].name.fr;
    const _titlename = strings.toolDoc + _name;
    const _href = cpanelTools[tool].to;
    const _icon = cpanelTools[tool].icon;
    const _desc = cpanelTools[tool].desc[locale] || cpanelTools[tool].desc.fr;
    const _cat = cpanelTools[tool].cat;
    const _offers = cpanelTools[tool].offers;
    const _imgSrc = useBaseUrl(`/img/docs/tools/${_icon}.png`);

    let _offersHtml = [];
    for (let i = 0; i < _offers.length; i++) {
        const offerName = _offers[i].name[locale] || _offers[i].name.fr;
        _offersHtml.push(<span key={'k' + i} className="badge badge--primary">{offerName}</span>);
    }

    return (
        <div className={'preview-tool-card'}>
            <Zoom><img className={'preview-img'} src={_imgSrc} alt={strings.preview + _name} title={strings.screenshot + _name} /></Zoom>
            <div className={'tool-desc-container'}>
                <div className={'tool-icon-container'}>
                    <CpanelIcon tool={_icon} title={_name} />
                </div>
                <div className={'tool-text-container'}>
                    <p>
                        <strong>{strings.toolLabel}{_name}</strong>
                    </p>
                    <p>{_desc}</p>
                    <div>{_offersHtml}</div>
                </div>
            </div>
        </div>
    );
}
