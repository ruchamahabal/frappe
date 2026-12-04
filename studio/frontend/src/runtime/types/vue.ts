export type VuePropType = {
	name: 'String' | 'Number' | 'Boolean' | 'Array' | 'Object' | 'Function'
	[key: string]: any
}

export type VuePropDefaultType = string | number | boolean | undefined
export type VuePropDefault = VuePropDefaultType | (() => VuePropDefaultType)

export type VueProp = {
	type: VuePropType | VuePropType[]
	default: VuePropDefault
	required: boolean
	condition?: (props: any) => boolean
}

export interface CustomVueComponentMeta {
	component_name: string
	studio_app: string
	file_path: string
	// null for a component that a script returns: it has no file in the app folder
	studio_file_path: string | null
}
