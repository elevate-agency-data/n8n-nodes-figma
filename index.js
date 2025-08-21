// This file ensures n8n can find and load your nodes and credentials
const { Figma } = require('./dist/nodes/Figma/Figma.node.js');

module.exports = {
	nodeTypes: {
		Figma: Figma,
	},
	credentialTypes: {
		FigmaOAuth2Api: require('./dist/credentials/FigmaOAuth2Api.credentials.js').FigmaOAuth2Api,
	},
};
