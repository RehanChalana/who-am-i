import Log from "./Log";

export default function LogBox() {
    return (
        <div className="p-4 font-mono border-2 border-green-600 bg-black/70 gap-2 rounded-lg">
            <div className="text-green-600 mb-4">&gt; terminal.log</div>
            <Log type="OK" message="Booting portfolio kernel.."/>
            <Log type="INFO" message="Booting portfolio kernel.."/>
            <Log type="INFO" message="Booting portfolio kernel.."/>
            <Log type="INFO" message="Booting portfolio kernel.."/>
            <Log type="WARN" message="Booting portfolio kernel.."/>
            <Log type="ERROR" message="Booting portfolio kernel.."/>
            <Log type="INFO" message="Booting portfolio kernel.."/>
        </div>
    )
}