interface BPRouteDefinition {
    path: string;
    name: string | undefined;
    component: React.ComponentType;
    exact?: boolean;
    adminOnly: boolean | false;
    identifier: string;
}
export interface BPServerRouteDefinition extends BPRouteDefinition {
    permission: string | string[] | null;
}
