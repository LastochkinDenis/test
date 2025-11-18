import './Tabs.scss';

interface IProps {
    name: string,
    tabs: Array<{key: string, text: string}>,
    callBack: (key: string) => void
}

//TODO ПЕРЕДЕЛАТЬ

export default function Tabs({name, tabs, callBack}: IProps) {

    return <div className="tabs">
        {
            tabs.map((tab, index) => {
                return <div key={tab.key} className='tab'>
                    <input
                    defaultChecked={index == 0}
                    id={tab.key + name} type="radio" onChange={() => callBack(tab.key)} value={tab.key} name={name} hidden/>
                    <label htmlFor={tab.key + name} className="tab-content p2">
                        {tab.text}
                    </label>
                </div>
            })
        }
    </div>
}