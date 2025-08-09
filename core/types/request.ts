import { Header, Query } from "encore.dev/api";

interface Params {
    // App ID of the Cooperative
    appID: Header<"App-Id">;
}

interface GetListParams extends Params {
    /**
     * The page number to retrieve.
     * Typically starts from 1. Used for paginated results.
     * Example: `1`
     */
    page: Query<number>;

    /**
     * The number of items per page.
     * Controls how many records are returned in each paginated response.
     * Example: `10`
     */
    size: Query<number>;

    /**
     * Whether to enable pagination.
     * Set to `true` to use Page/Size, `false` to return all records.
     * Example: `true`
     */
    pagination: Query<boolean>;

    /**
     * Free-text search keyword.
     * Used to filter records by matching text fields.
     * Example: `"cooperative name"`
     */
    search: Query<string>;
}

export interface GetListCooperative extends GetListParams {
    /**
     * Filter cooperatives by exact or partial name.
     * Optional — if omitted, all cooperatives are included.
     * Example: `"Merah Putih"`
     */
    name?: Query<string>;
}
