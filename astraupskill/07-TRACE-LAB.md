# Trace wildcard and fail-closed paths

For UNKNOWN plus ticket:read, the map lookup returns undefined, the fallback supplies an empty array, wildcard is absent and exact membership is false. For OWNER plus typo, the array contains wildcard, so the function returns true before it checks the unknown name.

Record those two traces beside the requester own-read pair. They demonstrate why unknown role handling and permission-name validation are different properties. As an extension, temporarily remove OWNER's wildcard in a local fixture and predict which assertion fails. Restore the source after the experiment. The delivered tests read actual source; they do not mutate production permission lists or simulate HTTP sessions. A route-level test is still needed to show this helper is used.
