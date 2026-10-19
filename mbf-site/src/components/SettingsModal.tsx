import { useRef, useState } from "react";
import { Modal } from "./Modal";
import { Slider } from "./Slider";
import { getBgUserPreference, setBgUserPreference } from "../AnimatedBackground";
import { useUnitySettingsStore } from "../UnitySettingsStore";

export function SettingsModal({ isVisible, onClose }: { isVisible: boolean, onClose: () => void }) {
    const [bgEnabled, setBgEnabled] = useState(getBgUserPreference());
    const { skipUnstrippedUnity, setSkipUnstrippedUnity, customLibunity, setCustomLibunity } = useUnitySettingsStore();
    const inputFile = useRef<HTMLInputElement | null>(null);

    return <Modal isVisible={isVisible}>
        <h2>Settings</h2>
        <div className="horizontalCenter">
            <p>Show animated background</p>
            <Slider on={bgEnabled} valueChanged={enabled => {
                setBgEnabled(enabled);
                setBgUserPreference(enabled);
            }}/>
        </div>
        <div className="horizontalCenter">
            <p>Disable custom Unity when patching</p>
            <Slider on={skipUnstrippedUnity} valueChanged={setSkipUnstrippedUnity}/>
        </div>
        {!skipUnstrippedUnity && <div className="horizontalCenter">
            <p>{customLibunity === null ? <>Using the default unstripped Unity</>
                : <>Using <code className="codeBox">{customLibunity.name}</code> as libunity.so</>}</p>
            <input type="file"
                accept=".so"
                multiple={false}
                ref={inputFile}
                style={{display: 'none'}}
                onChange={ev => {
                    const files = ev.target.files;
                    if(files !== null && files.length > 0) {
                        setCustomLibunity(files[0]);
                    }
                    ev.target.value = "";
                }}
            />
            <button onClick={() => inputFile.current?.click()}>Choose file</button>
            {customLibunity !== null && <button onClick={() => setCustomLibunity(null)}>Reset</button>}
        </div>}

        <div className="confirmButtons">
            <button onClick={onClose}>OK</button>
        </div>
    </Modal>
}
